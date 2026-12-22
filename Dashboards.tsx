import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Sparkles, Scale, Users, Award, Video, ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { useStore } from '../context/Store'
import { colleges, getCollege, scholarships } from '../data/db'
import { CollegeCard, Section, Empty, Demo, inr } from '../components/ui'
import Photo from '../components/Photo'
import { coverOf } from '../data/media'
const FIELDS: [string, string][] = [['State', 'State'], ['City', 'City'], ['Class 12 percentage', 'Class 12 %'], ['Exam name', 'Entrance exam'], ['Preferred course', 'Preferred course'], ['Annual budget (₹)', 'Budget'], ['Interests (e.g. Technology, Design)', 'Career interests']]
const ACTIONS: [string, string, string, any][] = [['/colleges', 'Discover Colleges', 'Search and filter institutions by course, fees and location.', Compass], ['/recommendations', 'AI College Recommendations', 'Ambitious, target and safer options for your profile.', Sparkles], ['/compare', 'Compare Colleges', 'Put courses, costs and facilities side by side.', Scale], ['/seniors', 'Connect With Seniors', 'Talk to students and alumni in your course.', Users], ['/scholarships', 'Find Scholarships', 'Match financial aid to your eligibility.', Award], ['/tours', 'Explore Virtual Tours', 'See campuses officially and through students’ eyes.', Video]]
export function Dashboard() {
  const { me, s } = useStore(); const p = me!.profile || {}
  const missing = FIELDS.filter(([k]) => !p[k]); const pct = Math.round(((FIELDS.length - missing.length) / FIELDS.length) * 100)
  const pref = String(p['Preferred course'] || '').toLowerCase()
  const matched = pref ? colleges.filter(c => c.courses.some(x => x.name.toLowerCase().includes(pref))) : []
  const rec = (matched.length ? matched : colleges).slice(0, 3)
  const saved = s.shortlist.map((id: string) => getCollege(id)).filter(Boolean) as any[]
  const deadlines = [...saved.filter(c => c.deadline).map(c => ({ n: c.name, d: c.deadline })), ...s.saved.map((id: string) => scholarships.find(x => x.id === id)).filter(Boolean).map((x: any) => ({ n: x.name, d: x.deadline }))]
  const chips = [p.City || p.State ? [p.City, p.State].filter(Boolean).join(', ') : '', p['Preferred course'], p['Annual budget (₹)'] ? 'Budget ₹' + p['Annual budget (₹)'] : ''].filter(Boolean) as string[]
  const R = 34, C = 2 * Math.PI * R
  const stats: [string, number][] = [['Colleges saved', s.shortlist.length], ['In comparison', s.compare.length], ['Scholarships saved', s.saved.length], ['Colleges viewed', s.recent.length]]
  return <div className="space-y-10">
    <section className="relative overflow-hidden rounded-2xl bg-aub-900 text-ice shadow-float"><div className="grid md:grid-cols-5">
      <div className="space-y-5 p-8 md:col-span-3 md:p-12"><p className="eyebrow !text-gilt">Student workspace</p>
        <h1 className="font-hero text-4xl font-semibold leading-[1.05] md:text-6xl">Welcome back, <em className="font-medium text-gilt">{me!.name}!</em></h1>
        <p className="max-w-md text-ice/75">Your next chapter starts with the right college decision.</p>
        <div className="max-w-sm"><div className="mb-1.5 flex justify-between text-xs text-ice/70"><span>Profile completion</span><span>{pct}%</span></div><div className="h-1.5 rounded-full bg-white/15"><div className="h-1.5 rounded-full bg-mari transition-all duration-700" style={{ width: pct + '%' }} /></div></div>
        <div className="flex flex-wrap gap-2">{chips.length ? chips.map(c => <span key={c} className="rounded-full border border-white/20 px-3 py-1 text-xs">{c}</span>) : <span className="text-xs text-ice/60">Add your details to personalise recommendations.</span>}</div>
        <Link to="/profile" className="btn !bg-mari !text-aub-900 hover:!bg-gilt">Complete Profile</Link></div>
      <div className="relative hidden min-h-[280px] md:col-span-2 md:block"><Photo src="hero-campus.jpg" alt="Campus" className="absolute inset-0 h-full w-full" /><div className="absolute inset-0 bg-gradient-to-r from-aub-900 via-aub-900/40 to-transparent" /></div></div></section>

    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ice-200 bg-ice-200 lg:grid-cols-4">{stats.map(([l, n]) => <div key={l} className="bg-ice-50 p-6"><b className="font-hero text-5xl font-semibold text-aub">{n}</b><p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">{l}</p></div>)}</section>

    <section className="space-y-4"><div><p className="eyebrow">Quick actions</p><h2 className="font-hero text-3xl font-semibold text-aub">Where would you like to begin?</h2></div>
      <div className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">{ACTIONS.map(([to, t, d, I], i) => <Link key={to} to={to} className="group flex items-start gap-4 border-t border-mari/50 py-6 transition hover:bg-beige/40"><span className="font-hero text-2xl italic text-mari">0{i + 1}</span><span className="min-w-0 flex-1"><b className="block font-display text-lg text-aub">{t}</b><span className="text-sm text-slate-500">{d}</span></span><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-aub/20 text-aub transition group-hover:border-aub group-hover:bg-aub group-hover:text-gilt"><I size={18} /></span></Link>)}</div></section>

    <section className="grid gap-5 lg:grid-cols-5">
      <div className="card flex items-center gap-5 lg:col-span-2"><svg width="92" height="92" viewBox="0 0 88 88" className="shrink-0" role="img" aria-label={`Profile ${pct}% complete`}><circle cx="44" cy="44" r={R} stroke="#E3D9C9" strokeWidth="6" fill="none" /><circle cx="44" cy="44" r={R} stroke="#B99A62" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} transform="rotate(-90 44 44)" /><text x="44" y="50" textAnchor="middle" fontSize="20" fontWeight="600" fill="#641E32" fontFamily="Cormorant Garamond, serif">{pct}%</text></svg>
        <div className="min-w-0 space-y-2"><h3 className="font-display text-lg font-semibold text-aub">Profile completion</h3>{missing.length ? <><p className="text-xs text-slate-500">Still missing:</p><div className="flex flex-wrap gap-1">{missing.slice(0, 4).map(([k, l]) => <span key={k} className="badge">{l}</span>)}{missing.length > 4 && <span className="badge">+{missing.length - 4}</span>}</div></> : <p className="text-sm text-slate-500">Your profile is complete.</p>}<Link to="/profile" className="btn-p !min-h-[2rem] !px-4 !py-1 text-xs">Complete Profile</Link></div></div>
      <div className="card space-y-2 lg:col-span-3"><h3 className="font-display text-lg font-semibold text-aub">Upcoming admission deadlines</h3>
        {deadlines.length ? deadlines.map((x, i) => <p key={i} className="flex items-center gap-2 border-b border-ice-200 py-1.5 text-sm last:border-0"><Clock size={14} className="text-mari-600" /><span className="flex-1 truncate">{x.n}</span><b className="text-aub">{x.d}</b></p>) : <p className="text-sm text-slate-500">Save colleges or scholarships to see their deadlines here. Always confirm dates on the official admission pages.</p>}</div></section>

    <section className="space-y-4"><div className="flex items-end justify-between"><div><p className="eyebrow">Recommended for you</p><h2 className="font-hero text-3xl font-semibold text-aub">Colleges worth a closer look</h2></div><Link to="/recommendations" className="text-sm font-semibold text-aub underline decoration-mari underline-offset-4">AI recommendations →</Link></div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{rec.map(c => <CollegeCard key={c.id} c={c} />)}</div></section>

    <section className="grid gap-5 lg:grid-cols-2">
      <Section title="Recently viewed">{s.recent.length ? <div className="grid gap-2">{s.recent.map((id: string) => { const c = getCollege(id); return c ? <Link key={id} to={'/colleges/' + id} className="flex items-center gap-3 rounded-lg p-1.5 transition hover:bg-beige/50"><Photo src={coverOf(c.id)} alt="" className="h-11 w-16 shrink-0 rounded-md" /><span className="min-w-0 flex-1"><b className="block truncate font-display text-sm text-aub">{c.name}</b><span className="text-xs text-slate-500">{c.city}</span></span></Link> : null })}</div> : <Empty text="No colleges viewed yet." />}</Section>
      <Section title="My shortlist" right={<Link to="/shortlist" className="btn-o !min-h-[2rem] !px-3 !py-1 text-xs">View All</Link>}>{saved.length ? <div className="grid gap-2">{saved.map(c => <div key={c.id} className="flex items-center gap-3 rounded-lg border border-ice-200 p-2"><Photo src={coverOf(c.id)} alt="" className="h-12 w-16 shrink-0 rounded-md" /><span className="min-w-0 flex-1"><b className="block truncate font-display text-sm text-aub">{c.name}</b><span className="flex items-center gap-1 text-xs text-slate-500"><MapPin size={11} />{c.city} · from {inr(Math.min(...c.courses.map((x: any) => x.fee)))}/yr</span></span><Link to={'/colleges/' + c.id} className="btn-o !min-h-[2rem] !px-3 !py-1 text-xs">View</Link></div>)}</div> : <Empty text="Nothing saved yet. Use Save on any college card." />}</Section></section></div>
}
export function RoleDash({ kind }: { kind: 'current' | 'alumni' }) {
  const { me, s, set, notify } = useStore(); const [v, setV] = useState({ college: '', course: '', proof: '' }); const [slots, setSlots] = useState('Sat 10:00, Sun 11:00'); const [exp, setExp] = useState('')
  const sendV = () => { if (!v.college || !v.course) return alert('Enter college and course.'); set((p: any) => ({ users: p.users.map((u: any) => u.id === me!.id ? { ...u, verified: 'pending', profile: { ...u.profile, ...v } } : u) })); notify('Verification submitted – pending admin review.') }
  const st = me!.verified
  return <div className="space-y-5"><h1 className="h2">{kind === 'current' ? 'Current Student' : 'Alumni'} Dashboard – {me!.name}</h1>
    <Section title="Verification Status"><p>Status: <span className="badge">{st === 'none' ? 'Not submitted' : st === 'pending' ? 'Pending – awaiting admin review' : st}</span></p>
      {(st === 'none' || st === 'rejected') && <div className="grid sm:grid-cols-3 gap-2"><input className="inp" placeholder="College" onChange={e => setV({ ...v, college: e.target.value })} /><input className="inp" placeholder="Course" onChange={e => setV({ ...v, course: e.target.value })} /><input className="inp" placeholder="Proof note (ID card / degree)" onChange={e => setV({ ...v, proof: e.target.value })} /><button className="btn-p" onClick={sendV}>Submit for verification</button></div>}</Section>
    <Section title="Incoming Requests">{s.incoming.map((r: any) => <div key={r.id} className="flex items-center justify-between gap-2 border-b py-2"><span>{r.from}: {r.text} <span className="badge">{r.status}</span></span>{r.status === 'pending' && <span className="flex gap-2"><button className="btn-s" onClick={() => set((p: any) => ({ incoming: p.incoming.map((x: any) => x.id === r.id ? { ...x, status: 'accepted' } : x) }))}>Accept</button><button className="btn-o" onClick={() => set((p: any) => ({ incoming: p.incoming.map((x: any) => x.id === r.id ? { ...x, status: 'declined' } : x) }))}>Decline</button></span>}</div>)}</Section>
    <Section title="Availability"><input className="inp" value={slots} onChange={e => setSlots(e.target.value)} /><p className="text-xs text-slate-500">Availability will be shown to students in a future update.</p></Section>
    <Section title="Share Experiences"><textarea className="inp" rows={3} value={exp} onChange={e => setExp(e.target.value)} placeholder="Share your experience (goes to moderation)" /><button className="btn-p" onClick={() => { if (!exp) return; set((p: any) => ({ videos: [...p.videos, { id: 'x' + Date.now(), title: 'Experience: ' + exp.slice(0, 40), by: me!.name, status: 'pending', kind: 'text' }] })); setExp(''); notify('Experience submitted for moderation.') }}>Submit for moderation</button></Section>
    <div className="flex gap-2 flex-wrap"><Link className="btn-s" to="/messages">Messaging</Link><Link className="btn-s" to="/sessions">Video counselling</Link><Link className="btn-o" to="/tours">Upload campus videos</Link></div></div>
}
export function Profile() {
  const { me, set } = useStore(); const [name, setName] = useState(me!.name); const [p, setP] = useState<any>(me!.profile)
  const save = () => { set((x: any) => ({ users: x.users.map((u: any) => u.id === me!.id ? { ...u, name, profile: p } : u) })); alert('Profile saved.') }
  const keys = me!.role === 'student' ? ['State', 'City', 'Class 12 percentage', 'Exam name', 'Preferred course', 'Annual budget (₹)', 'Interests (e.g. Technology, Design)'] : ['college', 'course', 'year']
  return <div className="max-w-lg card space-y-3"><h1 className="h2">Profile and Settings</h1><input className="inp" value={name} onChange={e => setName(e.target.value)} />{keys.map(k => <input key={k} className="inp" placeholder={k} value={p[k] || ''} onChange={e => setP({ ...p, [k]: e.target.value })} />)}<button className="btn-p" onClick={save}>Save</button></div>
}
