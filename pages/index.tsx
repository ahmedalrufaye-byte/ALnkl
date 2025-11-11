import React from 'react'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded p-8 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">شاحنتي — منصة النقل والشحن</h1>
            <p className="mt-2 opacity-90">ابدأ الآن: أنشئ طلب شحن أو تصفح العروض إن كنت سائقا.</p>
            <div className="mt-4 flex gap-3">
              <Link href="/auth/register" className="bg-white text-blue-600 px-4 py-2 rounded">سجل كمستخدم</Link>
              <Link href="/auth/login" className="border border-white px-4 py-2 rounded">تسجيل دخول</Link>
            </div>
          </div>
          <div className="hidden md:block bg-white/10 p-6 rounded">واجهة مبسطة</div>
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">مزايا المنصة...</div>
        <div className="bg-white p-6 rounded shadow">كيفية العمل...</div>
      </section>
    </div>
  )
}
