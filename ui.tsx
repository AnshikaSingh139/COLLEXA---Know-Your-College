import { Fragment } from 'react'
import React, { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, Navigate } from 'react-router-dom'
import { Menu, X, GraduationCap, Scale, MapPin, Bell, LayoutDashboard, Compass, Sparkles, Video, ShieldCheck, Users, Award, Calculator, MessageSquare, Bookmark, User, BadgeCheck, Star, LogOut, Heart } from 'lucide-react'
import { useStore, homeFor, Role } from '../context/Store'
import { College } from '../data/db'
import Photo from './Photo'
import { Portrait } from './Scene'
import { coverOf } from '../data/media'

export const Demo = () => null // legacy no-op: repetitive demo labels were removed; see the footer disclosure
export const Empty = ({ text }: { text: string }) => <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-beige-200 bg-beige/30 px-4 py-12 text-center text-slate-500"><Compass size={22} className="text-mari-600" /><p className="max-w-sm text-sm">{text}</p></div>
export const Section = ({ title, children, right, id }: any) => <section id={id} className="card scroll-mt-32 space-y-4"><div className="flex flex-wrap items-center justify-between gap-2 border-b border-ice-200 pb-3"><h3 className="font-display text-xl font-semibold text-aub">{title}</h3>{right}</div>{children}</section>
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

type Item = [string, string, any]
const side: Record<Role, Item[]> = {
  student: [['/dashboard', 'Dashboard', LayoutDashboard], ['/colleges', 'Explore Colleges', Compass], ['/recommendations', 'AI Recommendations', Sparkles], ['/compare', 'Compare Colleges', Scale], ['/tours', 'Virtual Tours', Video], ['/reality-check', 'Reality Check', ShieldCheck], ['/seniors', 'Connect With Seniors', Users], ['/scholarships', 'Scholarship Finder', Award], ['/cost', 'Actual Cost Calculator', Calculator], ['/ask', 'Ask COLLEXA', MessageSquare], ['/shortlist', 'My Shortlist', Bookmark], ['/profile', 'Profile and Settings', User]],
  current: [['/current', 'Dashboard', LayoutDashboard], ['/messages', 'Messaging', MessageSquare], ['/sessions', 'Video Counselling', Video], ['/tours', 'Upload Campus Videos', Video], ['/profile', 'Profile', User]],
  alumni: [['/alumni', 'Dashboard', LayoutDashboard], ['/messages', 'Messaging', MessageSquare], ['/tours', 'Upload Campus Videos', Video], ['/sessions', 'Video Counselling', Video], ['/profile', 'Profile', User]],
  admin: [['/admin', 'Admin Dashboard', LayoutDashboard]],
}
const studentNav: [string, string][] = [['/dashboard', 'Dashboard'], ['/colleges', 'Explore Colleges'], ['/tours', 'Virtual Tours'], ['/reality-check', 'Reality Check'], ['/scholarships', 'Scholarships'], ['/seniors', 'Connect With Seniors']]
const roleLabel: Record<Role, string> = { student: 'Aspiring Student', current: 'Current Student', alumni: 'Alumni', admin: 'Administrator' }
export const LogoMark = ({ className = 'h-10 w-10' }: { className?: string }) => <img src="/favicon.svg" alt="" className={className} />
export const Logo = ({ to, light }: { to: string; light?: boolean }) => <Link to={to} aria-label="COLLEXA – Know Your College" className="flex w-fit shrink-0 items-center gap-2 sm:gap-3"><LogoMark className="h-8 w-8 sm:h-10 sm:w-10" /><span className="leading-none"><b className={`block font-hero text-xl font-semibold tracking-[0.12em] sm:text-[26px] ${light ? 'text-ice' : 'text-aub'}`}>COLLEXA</b><span className={`block text-[7px] uppercase tracking-[0.24em] sm:text-[9px] sm:tracking-[0.28em] ${light ? 'text-gilt' : 'text-mari-600'}`}>Know your college</span></span></Link>

// Layout maths: logo (~190px) + 6 nav items (~800px incl. padding, whitespace-nowrap) + actions (~150px) fit inside 1400px at the xl (1280px) breakpoint; below xl a hamburger menu is used.
export function Navbar() {
  const { me, s, logout } = useStore(); const [open, setOpen] = useState(false); const [bell, setBell] = useState(false)
  const items: [string, string][] = me ? (me.role === 'student' ? studentNav : side[me.role].map(([t, l]) => [t, l] as [string, string])) : []
  return <header className="sticky top-0 z-40 border-b border-ice-200 bg-ice/90 backdrop-blur">
    <div className="mx-auto flex h-[68px] max-w-[1400px] items-center gap-4 px-4 lg:px-6">
      <Logo to={me ? homeFor(me.role) : '/'} />
      <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-1 xl:flex">{items.map(([to, l]) => <NavLink key={to} to={to} className={({ isActive }) => `relative whitespace-nowrap px-3 py-2 text-[13px] font-medium tracking-wide transition-colors ${isActive ? 'text-aub' : 'text-slate-600 hover:text-aub'}`}>{({ isActive }) => <>{l}<span className={`absolute inset-x-3 -bottom-[13px] h-[2px] origin-left bg-mari transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} /></>}</NavLink>)}</nav>
      <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
        {me && <div className="relative"><button aria-label="Notifications" className="btn-o relative !h-10 !w-10 !p-0" onClick={() => setBell(!bell)}><Bell size={16} />{s.notes.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-aub px-1 text-[10px] font-bold text-ice-50">{s.notes.length}</span>}</button>
          {bell && <div className="absolute right-0 mt-2 w-72 space-y-1 rounded-xl border border-ice-200 bg-ice-50 p-3 text-sm shadow-float">{s.notes.map((n: string, i: number) => <p key={i} className="border-b border-ice-200 pb-1 last:border-0">{n}</p>)}</div>}</div>}
        {me && <Portrait name={me.name} className="hidden h-10 w-10 rounded-full ring-2 ring-mari sm:block" />}
        {me && <button className="btn-o" onClick={logout}><LogOut size={16} /><span className="hidden sm:inline">Logout</span></button>}
        <button className="btn-o !h-10 !w-10 !p-0 xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div></div>
    {open && me && <div className="grid max-h-[70vh] gap-1 overflow-y-auto border-t border-ice-200 bg-ice px-4 py-3 xl:hidden">{side[me.role].map(([to, l, I]) => <NavLink key={to + l} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-aub text-ice-50' : 'bg-ice-50 text-aub'}`}><I size={16} />{l}</NavLink>)}</div>}
  </header>
}
export const Footer = () => <footer className="mt-20 bg-aub-900 text-ice"><div className="h-[3px] bg-gradient-to-r from-transparent via-mari to-transparent" /><div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-12 text-sm md:grid-cols-3">
  <div><Logo to="/" light /><p className="mt-2 font-hero text-lg italic text-ice/80">Know Your College. Own Your Future.</p><p className="mt-3 max-w-xl text-xs leading-relaxed text-ice/55">COLLEXA currently features illustrative university profiles and sample student experiences as part of its prototype environment. Institutional information and experiences will be integrated with verified sources as the platform expands.</p></div>
  <div className="grid content-start gap-1.5 text-ice/80"><Link className="hover:text-gilt" to="/profile">Profile</Link><Link className="hover:text-gilt" to="/colleges">Explore Colleges</Link><Link className="hover:text-gilt" to="/reality-check">Reality Check</Link><Link className="hover:text-gilt" to="/scholarships">Scholarships</Link></div>
  <div className="grid content-start gap-1.5 text-ice/80"><Link className="hover:text-gilt" to="/privacy">Privacy Policy</Link><Link className="hover:text-gilt" to="/terms">Terms and Conditions</Link><Link className="hover:text-gilt" to="/community">Student Community (Coming Soon)</Link></div></div></footer>

export function Layout() {
  const { me } = useStore(); const loc = useLocation()
  const showSide = me && !['/login', '/signup', '/setup'].includes(loc.pathname)
  return <><Navbar /><div className="mx-auto flex max-w-[1400px] gap-8 px-4 pt-8 lg:px-6">
    {showSide && <aside className="hidden w-64 shrink-0 lg:block"><div className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col rounded-2xl bg-aub-900 p-3 text-ice shadow-float">
      <p className="px-3 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-gilt">Navigate</p>
      <nav aria-label="Sidebar" className="grid flex-1 gap-0.5 overflow-y-auto">{side[me!.role].map(([to, l, I]) => <NavLink key={to + l} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-[13px] font-medium transition-colors ${isActive ? 'border-mari bg-white/10 text-gilt' : 'border-transparent text-ice/75 hover:bg-white/5 hover:text-ice'}`}><I size={16} className="shrink-0" /><span className="truncate">{l}</span></NavLink>)}</nav>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/10 p-3"><Portrait name={me!.name} className="h-10 w-10 shrink-0 rounded-full ring-2 ring-mari" /><div className="min-w-0"><p className="truncate text-sm font-semibold">{me!.name}</p><p className="truncate text-xs text-ice/60">{roleLabel[me!.role]}</p></div></div></div></aside>}
    <main key={loc.pathname} className="page-in min-w-0 flex-1 pb-4"><Outlet /></main></div><Footer /></>
}
export const Protected = ({ roles, children }: { roles?: Role[]; children: any }) => { const { me } = useStore(); if (!me) return <Navigate to="/login" replace />; if (roles && !roles.includes(me.role)) return <Navigate to={homeFor(me.role)} replace />; return <Fragment key={me.id}>{children}</Fragment> }

export function CollegeCard({ c }: { c: College }) {
  const { s, toggle } = useStore(); const sv = s.shortlist.includes(c.id); const cm = s.compare.includes(c.id)
  const fees = c.courses.map(x => x.fee)
  return <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ice-200 bg-ice-50 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-float">
    <div className="relative h-48 shrink-0 overflow-hidden"><Photo src={coverOf(c.id)} alt={`${c.name} campus`} className="h-full w-full transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-aub-900/85 via-aub-900/10 to-transparent" />
      <span className="absolute left-3 top-3 rounded-full bg-ice/90 px-2.5 py-0.5 text-[11px] font-semibold text-aub">{c.type}</span>
      <h3 className="absolute inset-x-4 bottom-3 font-display text-lg font-semibold leading-snug text-ice">{c.name}</h3></div>
    <div className="flex flex-1 flex-col gap-2.5 p-5">
      <p className="flex items-center gap-1 text-xs text-slate-500"><MapPin size={12} />{c.city}, {c.state} · {c.uni}</p>
      <p className="line-clamp-2 text-sm text-slate-600">{c.overview.split('. ')[0]}.</p>
      <div className="flex flex-wrap gap-1">{c.courses.slice(0, 3).map(x => <span key={x.name} className="badge">{x.name}</span>)}</div>
      <p className="text-sm">Tuition <b className="text-aub">{inr(Math.min(...fees))} – {inr(Math.max(...fees))}</b>/yr</p>
      <p className="text-xs text-slate-500">Placements: avg {c.placement.avg} · highest {c.placement.highest}</p>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-2"><Link to={`/colleges/${c.id}`} className="btn-p col-span-2">View Details</Link>
        <button className={`btn-o ${cm ? '!border-mari !bg-mari-100' : ''}`} onClick={() => toggle('compare', c.id)}><Scale size={15} />{cm ? 'Comparing' : 'Compare'}</button>
        <button className={`btn-o ${sv ? '!border-mari !bg-mari-100' : ''}`} onClick={() => toggle('shortlist', c.id)}><Heart size={15} fill={sv ? 'currentColor' : 'none'} />{sv ? 'Saved' : 'Save'}</button></div></div></article>
}
export const SeniorCard = ({ x, col }: any) => <div className="flex h-full flex-col gap-3 rounded-2xl border border-ice-200 bg-ice-50 p-5 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-float"><div className="flex items-center gap-3"><Portrait name={x.name} className="h-14 w-14 rounded-full ring-2 ring-mari" /><div className="min-w-0"><b className="block truncate font-display text-aub">{x.name}</b><p className="truncate text-xs text-slate-500">{col?.name}</p></div></div>
  <p className="text-sm">{x.course} · {x.year}</p><div className="flex flex-wrap gap-1"><span className="badge">{x.status}</span><span className="badge !bg-mari-100"><BadgeCheck size={12} />Mentor profile</span></div><p className="text-xs text-slate-500">{x.bio}</p>
  <Link to={`/seniors/${x.id}`} className="btn-s mt-auto">View Profile</Link></div>
export const Stars = () => <Star size={14} className="text-mari" />
