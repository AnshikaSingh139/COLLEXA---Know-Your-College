import { useState } from 'react'
import { Link, Outlet, Navigate, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useStore, homeFor } from '../context/Store'
import { Navbar, Logo } from './ui'
export const PublicOnly = ({ children }: { children: any }) => { const { me } = useStore(); return me ? <Navigate to={homeFor(me.role)} replace /> : children }
function PublicNav() {
  const [open, setOpen] = useState(false)
  const items: [string, string][] = [['/#about', 'About'], ['/#how', 'How It Works']]
  return <header className="sticky top-0 z-40 border-b border-ice-200 bg-ice/90 backdrop-blur"><div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4">
    <Logo to="/" />
    <nav className="hidden items-center gap-10 text-[13px] font-medium uppercase tracking-[0.18em] text-slate-600 md:flex">{items.map(([to, l]) => <Link key={l} to={to} className="relative py-1 transition-colors hover:text-aub after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-mari after:transition-transform hover:after:scale-x-100">{l}</Link>)}</nav>
    <div className="flex items-center gap-2"><Link to="/login" className="btn-o">Login</Link><Link to="/signup" className="btn-p">Get Started</Link><button className="btn-o !h-10 !w-10 !p-0 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button></div></div>
    {open && <div className="grid gap-1 border-t border-ice-200 px-4 pb-3 pt-2 md:hidden">{items.map(([to, l]) => <Link key={l} to={to} onClick={() => setOpen(false)} className="rounded-lg bg-ice-50 px-3 py-2 font-medium text-aub">{l}</Link>)}</div>}</header>
}
export default function PublicLayout() {
  const { me } = useStore(); const loc = useLocation()
  return <>{me ? <Navbar /> : <PublicNav />}<div key={loc.pathname} className="page-in"><Outlet /></div>
    <footer className="mt-20 bg-aub-900 text-ice"><div className="h-[3px] bg-gradient-to-r from-transparent via-mari to-transparent" /><div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-4 px-4 py-8 text-sm">
      <div className="max-w-2xl space-y-2"><Logo to="/" light /><p className="text-xs leading-relaxed text-ice/60">COLLEXA currently features illustrative university profiles and sample student experiences as part of its prototype environment. Institutional information and experiences will be integrated with verified sources as the platform expands.</p></div>
      <span className="flex gap-6 text-ice/80"><Link className="hover:text-gilt" to="/privacy">Privacy</Link><Link className="hover:text-gilt" to="/terms">Terms</Link></span></div></footer></>
}
