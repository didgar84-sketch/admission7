import '../styles/globals.css'
import React from 'react'
export const metadata = { title: 'پلتفرم پذیرش تحصیلی' }
export default function RootLayout({ children }: { children: React.ReactNode }) { return (<html lang="fa" dir="rtl"><body className="min-h-screen"><div className="max-w-4xl mx-auto px-4">{children}</div></body></html>) }
