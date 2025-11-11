import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import API from '../utils/api'
import { useAuth } from '../utils/auth'

const Map = dynamic(()=> import('../components/Map'), { ssr: false })

export default function Dashboard(){
  const auth = useAuth()
  const [orders, setOrders] = useState<any[]>([])
  const [fromLat, setFromLat] = useState(33.3152)
  const [fromLng, setFromLng] = useState(44.3661)
  const [toLat, setToLat] = useState(32.0)
  const [toLng, setToLng] = useState(44.0)
  const [weight, setWeight] = useState(100)
  const [msg, setMsg] = useState('')

  async function createOrder(){
    try{
      const res = await API.post('/orders', { fromLat, fromLng, toLat, toLng, weightKg: weight })
      setMsg('تم إنشاء الطلب #' + res.data.id)
      loadOrders()
    }catch(e:any){ setMsg(e.response?.data?.error || e.message) }
  }

  async function loadOrders(){ try{ const res = await API.get('/orders') ; setOrders(res.data) }catch(e:any){} }

  useEffect(()=>{ loadOrders() },[])

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">إنشاء طلب جديد</h3>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input value={fromLat} onChange={e=>setFromLat(Number(e.target.value))} className="p-2 border rounded" />
            <input value={fromLng} onChange={e=>setFromLng(Number(e.target.value))} className="p-2 border rounded" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input value={toLat} onChange={e=>setToLat(Number(e.target.value))} className="p-2 border rounded" />
            <input value={toLng} onChange={e=>setToLng(Number(e.target.value))} className="p-2 border rounded" />
          </div>
          <input value={weight} onChange={e=>setWeight(Number(e.target.value))} className="p-2 border rounded" />
          <button onClick={createOrder} className="mt-2 bg-blue-600 text-white py-2 rounded">إنشاء</button>
          {msg && <div className="text-sm mt-2">{msg}</div>}
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">الطلبات الحالية</h3>
        <ul className="space-y-2">
          {orders.map(o=> (
            <li key={o.id} className="p-2 border rounded">
              <div>#{o.id} — الوزن: {o.weightKg} كغم</div>
              <div className="text-xs">من: {o.fromLat},{o.fromLng} — إلى: {o.toLat},{o.toLng}</div>
              <div className="mt-2">العروض:</div>
              <ul className="mt-1 ml-4 text-sm">
                {o.offers?.map((of:any)=>(
                  <li key={of.id} className="flex items-center justify-between">
                    <div>{of.price} IQD — ETA {of.etaMins}m</div>
                    <button className="text-sm text-blue-600" onClick={async()=>{ await API.post(`/orders/offers/${of.id}/accept`); loadOrders(); }}>قبول</button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-2 bg-white p-4 rounded shadow mt-4">
        <h3 className="font-semibold mb-2">خريطة المسار (تجريبي)</h3>
        <Map from={[fromLat, fromLng]} to={[toLat, toLng]} />
      </div>
    </div>
  )
}
