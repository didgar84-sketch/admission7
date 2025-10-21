'use client'
import React, { useState } from 'react'
export default function AIChat(){
  const [q,setQ]=useState(''); const [res,setRes]=useState<any>(null); const [loading,setLoading]=useState(false);
  async function ask(e:any){ e.preventDefault(); setLoading(true); setRes(null);
    const r = await fetch('/api/rag', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ query: q })});
    const j = await r.json(); setRes(j); setLoading(false);
  }
  return (<div className="py-8">
    <h2 className="text-white text-2xl mb-4">چت هوشمند (Qdrant)</h2>
    <form onSubmit={ask} className="mb-4"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="سوال خود را وارد کنید..." className="p-3 rounded w-full"/><div className="mt-3"><button className="px-4 py-2 rounded bg-white text-black">{loading?'در حال درخواست...':'ارسال'}</button></div></form>
    {res && <div className="card mt-4"><h3 className="font-bold">پاسخ</h3><div className="mt-2 whitespace-pre-wrap">{res.answer}</div><div className="mt-3 text-sm">منابع: {res.sources?.join(', ')}</div></div>}
  </div>)}
