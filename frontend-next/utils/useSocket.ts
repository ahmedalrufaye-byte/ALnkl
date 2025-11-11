import { useEffect, useState } from 'react'
import { io, Socket } from 'socket.io-client'

export default function useSocket() {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [notifications, setNotifications] = useState<string[]>([])

  useEffect(()=>{
    const s = io(process.env.NEXT_PUBLIC_API_URL?.replace('/api','') || 'http://localhost:4000', { transports: ['websocket'] })
    setSocket(s)
    s.on('connect', ()=> console.log('socket connected', s.id))
    s.on('new_offer', (data:any)=> {
      setNotifications(n => [JSON.stringify(data), ...n].slice(0,10))
    })
    return ()=> { s.disconnect() }
  },[])

  return { socket, notifications }
}
