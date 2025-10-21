'use client'
import React, { useEffect, useState } from 'react'
export default function UniversitiesPage(){
  const [univs,setUnivs]=useState<any[]>([])
  useEffect(()=>{ fetch('/universities.json').then(r=>r.json()).then(d=>setUnivs(d)) },[])
  return (<div className="py-8">
    <h2 className="text-white text-2xl mb-4">دانشگاه‌ها</h2>
    <div className="grid gap-4">{univs.map(u=> (<div key={u.id} className="card"><h3 className="font-bold">{u.persian_name ?? u.name}</h3><p className="text-sm">{u.description}</p></div>))}</div>
  </div>)
}
