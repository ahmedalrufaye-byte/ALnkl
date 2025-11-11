import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import useSocket from '../utils/useSocket'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { socket, notifications } = useSocket()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="bg-white dark:bg-gray-800 shadow p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">ش</div>
            <div>
              <div className="font-bold">شاحنتي</div>
              <div className="text-xs text-gray-500">منصة النقل والشحن</div>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/" className="text-sm">الرئيسية</Link>
            <Link href="/dashboard" className="text-sm">لوحة التحكم</Link>
            <Link href="/trips" className="text-sm">الرحلات</Link>
            <Link href="/profile" className="text-sm">الملف</Link>
            <div className="relative">
              <button className="px-3 py-1 bg-gray-100 rounded">الإشعارات ({notifications.length})</button>
              {notifications.length > 0 && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-700 shadow rounded p-2">
                  {notifications.map((n:any,i:number)=>(<div key={i} className="text-sm border-b py-1">{n}</div>))}
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {children}
      </main>
    </div>
  )
}
