import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '../../utils/auth'

export default function Login() {
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const auth = useAuth()
  const router = useRouter()

  async function submit(e:any){ e.preventDefault(); try{ await auth.login(phone, password); router.push('/dashboard') }catch(err:any){ setMsg(err.response?.data?.error || err.message) } }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">تسجيل الدخول</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="الهاتف" className="w-full p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="كلمة المرور" type="password" className="w-full p-2 border rounded" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">دخول</button>
        {msg && <div className="text-sm text-red-600">{msg}</div>}
      </form>
    </div>
  )
}
