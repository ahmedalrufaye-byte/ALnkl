import React, { createContext, useContext, useEffect, useState } from 'react'
import API, { setToken } from './api'

type User = { id:number, phone:string, role:string } | null
const AuthContext = createContext<any>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null)
  useEffect(()=>{
    const token = localStorage.getItem('token')
    if (token) {
      setToken(token)
      // optionally fetch user profile
      try { const u = JSON.parse(localStorage.getItem('user')||'null'); setUser(u) } catch(e){}
    }
  },[])

  async function login(phone:string, password:string) {
    const res = await API.post('/auth/login', { phone, password })
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    setToken(res.data.token)
    setUser(res.data.user)
    return res.data.user
  }

  async function register(payload:any) {
    const res = await API.post('/auth/register', payload)
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    setToken(res.data.token)
    setUser(res.data.user)
    return res.data.user
  }

  function logout() {
    localStorage.removeItem('token'); localStorage.removeItem('user'); setToken(undefined); setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext) }
