import React from 'react'
import { useAuth } from '../utils/auth'

export default function Profile(){
  const auth = useAuth()
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">الملف الشخصي</h3>
      <div>الهاتف: {auth.user?.phone}</div>
      <div>الدور: {auth.user?.role}</div>
      <button className="mt-3 bg-red-500 text-white py-1 px-3 rounded" onClick={()=>auth.logout()}>تسجيل خروج</button>
    </div>
  )
}
