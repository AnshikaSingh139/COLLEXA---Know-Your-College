import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
// DEMO-ONLY account isolation in localStorage. This is NOT real security: anyone using this browser can read or edit it.
// For production, move authentication and data to a real backend.
export type Role = 'student' | 'current' | 'alumni' | 'admin'
export type User = { id: string; name: string; email: string; salt: string; hash: string; role: Role; verified: 'none' | 'pending' | 'approved' | 'rejected'; profile: any }
const KEY = 'collexa_v2'
export async function hashPassword(password: string, salt: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + password))
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('')
}
const admin: User = { id: 'admin', name: 'Administrator', email: 'admin@collexa.demo', salt: 'admin', hash: 'bf6b5bdb74c79ece9fc0ad0ac9fb0359f9555d4f35a83b2e6ec69ae99e09603d', role: 'admin', verified: 'approved', profile: {} }
// Data that belongs to one account only
const freshData = () => ({ shortlist: [] as string[], saved: [] as string[], compare: [] as string[], savedComparisons: [] as string[][], costs: [] as any[], conns: [] as any[], msgs: {} as Record<string, any[]>, sessions: [] as any[], recent: [] as string[], notes: ['Welcome to COLLEXA!'] as string[], incoming: [{ id: 'r1', from: 'Aspiring student', text: 'Wants to chat about BTech CSE', status: 'pending' }] as any[] })
// Platform-wide data (accounts, session, moderation queues)
const shared = { users: [admin] as User[], me: null as string | null, reports: [] as any[], videos: [] as any[] }
type Root = typeof shared & { data: Record<string, ReturnType<typeof freshData>> }
type S = typeof shared & ReturnType<typeof freshData>
function load(): Root {
  try {
    const r: Root = { ...shared, data: {}, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
    return { ...r, me: r.users.some(u => u.id === r.me) ? r.me : null }
  } catch { return { ...shared, data: {} } }
}
// One-time upgrade of the old store: keeps accounts and profiles, removes plain-text passwords.
// Old saved items were mixed between users, so they are deliberately not carried over.
export async function migrate() {
  try {
    const old = JSON.parse(localStorage.getItem('collexa_v1') || 'null')
    if (!old) return
    if (!localStorage.getItem(KEY)) {
      const users = await Promise.all((old.users || []).filter((u: any) => u.id !== 'admin').map(async ({ password, ...u }: any) => ({ ...u, salt: u.id, hash: await hashPassword(password, u.id) })))
      localStorage.setItem(KEY, JSON.stringify({ users: [admin, ...users], me: null, reports: old.reports || [], videos: old.videos || [], data: {} }))
    }
    localStorage.removeItem('collexa_v1')
  } catch (e) { console.warn('Could not upgrade old demo data', e) }
}
const Ctx = createContext<any>(null)
export const useStore = () => useContext(Ctx) as { s: S; set: (f: Partial<S> | ((s: S) => Partial<S>)) => void; me: User | null; notify: (t: string) => void; toggle: (k: 'shortlist' | 'saved' | 'compare', id: string) => boolean; guard: () => boolean; logout: () => void }
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [root, setRoot] = useState<Root>(load)
  const nav = useNavigate(); const loc = useLocation()
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(root)) } catch { /* storage unavailable */ } }, [root])
  // Keep other open tabs on the same session
  useEffect(() => { const sync = (e: StorageEvent) => { if (e.key === KEY || e.key === null) setRoot(load()) }; window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync) }, [])
  const view = (r: Root, uid: string | null): S => { const { data, ...rest } = r; return { ...rest, ...freshData(), ...(uid ? data[uid] : data['']) } }
  const uid = root.me
  const s = view(root, uid)
  const me = s.users.find(u => u.id === s.me) || null
  // Writes are bound to the account that was active when this render happened
  const set = (f: any) => setRoot(p => {
    const patch = typeof f === 'function' ? f(view(p, uid)) : f
    const next: any = { ...p }; const own: any = {}
    Object.entries(patch).forEach(([k, v]) => { if (k in shared) next[k] = v; else own[k] = v })
    if (Object.keys(own).length) next.data = { ...p.data, [uid || '']: { ...freshData(), ...p.data[uid || ''], ...own } }
    return next
  })
  const notify = (t: string) => set((p: S) => ({ notes: [t, ...p.notes].slice(0, 20) }))
  const guard = () => { if (!me) { alert('Please log in first.'); nav('/login?next=' + encodeURIComponent(loc.pathname)); return false } return true }
  const toggle = (k: any, id: string) => {
    if (k !== 'compare' && !guard()) return false
    set((p: S) => { const a = p[k as 'shortlist'] as string[]; if (a.includes(id)) return { [k]: a.filter(x => x !== id) }; if (k === 'compare' && a.length >= 3) { alert('Compare up to 3 colleges.'); return {} } return { [k]: [...a, id] } })
    return true
  }
  const logout = () => { setRoot(p => { const { '': _guest, ...data } = p.data; return { ...p, me: null, data } }); nav('/login', { replace: true }) }
  return <Ctx.Provider value={{ s, set, me, notify, toggle, guard, logout }}>{children}</Ctx.Provider>
}
export const homeFor = (r?: Role) => r === 'current' ? '/current' : r === 'alumni' ? '/alumni' : r === 'admin' ? '/admin' : '/dashboard'
