import React, { useEffect, useState } from 'react'
import API from '../utils/api'

export default function Trips(){
  const [trips, setTrips] = useState<any[]>([])
  useEffect(()=>{ async function load(){ try{ const res = await API.get('/trips'); setTrips(res.data) }catch(e){} } load() },[])
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">الرحلات</h3>
      <ul className="space-y-2">{trips.map(t=>(<li key={t.id} className="p-2 border rounded">رحلة #{t.id} — حالة</li>))}</ul>
    </div>
  )
}
