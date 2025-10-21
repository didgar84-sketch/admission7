/** Upsert to Qdrant using OpenAI embeddings **/
import OpenAI from "openai";
import { QdrantClient } from '@qdrant/js-client-rest';
import fs from 'fs';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
function qdrantClient(){ const url=process.env.QDRANT_URL; const apiKey=process.env.QDRANT_API_KEY; if(!url) throw new Error('QDRANT_URL not set'); return new QdrantClient({url, apiKey}); }
async function chunkText(text, maxChars=2000){ const parts=[]; for(let i=0;i<text.length;i+=maxChars) parts.push(text.slice(i,i+maxChars)); return parts; }
async function main(){ const client=qdrantClient(); const collection=process.env.QDRANT_COLLECTION||'admission'; const docs=JSON.parse(fs.readFileSync('scripts/sample_docs.json','utf-8'));
 for(const doc of docs){ const chunks=await chunkText(doc.text||doc.description||''); for(const [i,chunk] of chunks.entries()){ const emb=await openai.embeddings.create({ model:'text-embedding-3-small', input:chunk }); const vector=emb.data[0].embedding; const point={ id:`${doc.id||doc.source_url}-${i}`, vector, payload:{ source_url:doc.source_url||null, text:chunk.slice(0,1000) } }; await client.upsert(collection, { wait:true, points:[point] }); console.log('upserted', point.id); } }
 console.log('done'); }
main().catch(err=>{ console.error(err); process.exit(1); });
