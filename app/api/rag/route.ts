import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { QdrantClient } from '@qdrant/js-client-rest';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function qdrantClient() {
  const url = process.env.QDRANT_URL;
  const apiKey = process.env.QDRANT_API_KEY;
  if (!url) throw new Error('QDRANT_URL not set');
  return new QdrantClient({ url, apiKey });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const query = body.query as string;
    if (!query) return NextResponse.json({ error: 'query required' }, { status: 400 });

    const embResp = await openai.embeddings.create({ model: 'text-embedding-3-small', input: query });
    const vector = embResp.data[0].embedding;

    const client = qdrantClient();
    const collection = process.env.QDRANT_COLLECTION ?? 'admission';

    // Qdrant client expects collection name first and snake_case option names
    const searchRes = await client.search(collection, { vector, limit: 6, with_payload: true });

    const matches = (searchRes ?? []).map((m:any) => ({ id: m.id, score: m.score, source_url: m.payload?.source_url, text: (m.payload?.text || '').slice(0,1000) }));
    const contexts = matches.map((m:any, i:number) => `Source ${i+1}: ${m.source_url || 'unknown'}\n${m.text}`).join('\n---\n');

    const prompt = `پرسش: ${query}\n\nمتن‌های مرتبط:\n${contexts}\n\nلطفاً پاسخ دقیق و مستند به زبان فارسی بنویس و منابع را فهرست کن.`;

    const completion = await openai.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'system', content: 'تو یک مشاور تحصیلی دقیق و مستند هستی.' }, { role: 'user', content: prompt }], temperature: 0.0, max_tokens: 800 });

    const answer = completion.choices?.[0]?.message?.content ?? '';

    return NextResponse.json({ answer, sources: matches.map((m:any)=>m.source_url) });
  } catch (err:any) {
    console.error(err);
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
