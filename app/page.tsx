import React from 'react'
import Link from 'next/link'
export default function HomePage(){ return (
  <div className="py-12 text-center text-white">
    <h1 className="text-3xl font-bold">پلتفرم نمونه پذیرش تحصیلی</h1>
    <p className="mt-4">نسخهٔ Qdrant-integrated برای RAG</p>
    <div className="mt-6 flex justify-center gap-4">
      <Link href="/universities" className="px-4 py-2 rounded bg-white text-black">دانشگاه‌ها</Link>
      <Link href="/ai" className="px-4 py-2 rounded border border-white">چت هوشمند</Link>
    </div>
  </div>
)}
