import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { seniors, colleges, getCollege, allCourseNames } from '../data/db'
import { SeniorCard, Empty, Section, Demo } from '../components/ui'
import { useStore } from '../context/Store'
export function Seniors() {
  const { me } = useStore(); const [q, setQ] = useSearchParams(); const [broad, setBroad] = useState(false)
  const g = (k: string) => q.get(k) || ''; const upd = (k: string, v: string) => { const n = new URLSearchParams(q); v ? n.set(k, v) : n.delete(k); setQ(n) }
  const course = g('course') || (me?.role === 'student' && !g('college') ? me.profile['Preferred course'] || '' : '')
  let res = seniors.filter(x => (!g('college') || x.collegeId === g('college')) && (!course || x.course.toLowerCase() === course.toLowerCase()) && (!g('status') || x.status === g('status')))
  const more = seniors.filter(x => (!g('college') || x.collegeId === g('college')) && !res.includes(x))
  return <div className="space-y-4"><h1 className="h2">Talk to Someone Who Has Experienced Your Dream College.</h1>
    <div className="card grid sm:grid-cols-3 gap-2"><select className="inp" value={g('college')} onChange={e => upd('college', e.target.value)}><option value="">All colleges</option>{colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      <select className="inp" value={course} onChange={e => upd('course', e.target.value)}><option value="">All courses</option>{allCourseNames.map(c => <option key={c}>{c}</option>)}</select>
      <select className="inp" value={g('status')} onChange={e => upd('status', e.target.value)}><option value="">Student or Alumni</option><option>Current Student</option><option>Alumni</option></select></div>
    {res.length ? <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{res.map(x => <SeniorCard key={x.id} x={x} col={getCollege(x.collegeId)} />)}</div> : <Empty text="No verified seniors are available for this course yet." />}
    {more.length > 0 && <button className="btn-o" onClick={() => setBroad(!broad)}>{broad ? 'Hide' : 'Broaden search: show other courses'}</button>}
    {broad && <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{more.map(x => <SeniorCard key={x.id} x={x} col={getCollege(x.collegeId)} />)}</div>}</div>
}
export function SeniorProfile() {
  const { id } = useParams(); const x = seniors.find(y => y.id === id); const { s, set, guard, notify } = useStore(); const [slot, setSlot] = useState(''); const [open, setOpen] = useState(false)
  if (!x) return <Empty text="Senior not found." />
  const conn = s.conns.find((c: any) => c.seniorId === x.id)
  const msg = () => { if (!guard() || conn) return; set((p: any) => ({ conns: [...p.conns, { id: 'c' + Date.now(), seniorId: x.id, status: 'pending' }] })); notify('Connection request sent to ' + x.name) }
  const book = () => { if (!guard()) return; if (!slot) return alert('Pick a time slot.'); set((p: any) => ({ sessions: [...p.sessions, { id: 'v' + Date.now(), seniorId: x.id, slot, status: 'Requested' }] })); notify('Video counselling requested with ' + x.name); setOpen(false) }
  return <div className="card space-y-3"><h1 className="h2">{x.name}</h1><p>{getCollege(x.collegeId)?.name} · {x.course} · {x.year} · <span className="badge">{x.status}</span> <span className="badge">Mentor profile</span></p><p>{x.bio}</p><p className="text-sm">Guidance areas: {x.areas.join(', ')}</p>
    <div className="flex gap-2 flex-wrap"><button className="btn-s" disabled={!!conn} onClick={msg}>{conn ? `Connection: ${conn.status}` : 'Send Message'}</button><button className="btn-p" onClick={() => guard() && setOpen(!open)}>Request Video Counselling</button>{conn && <Link className="btn-o" to="/messages">Open chat</Link>}</div>
    {open && <div className="border rounded-xl p-3 space-y-2"><p className="text-sm font-semibold">Available slots</p><div className="flex gap-2 flex-wrap">{x.slots.map(t => <button key={t} className={`btn-o ${slot === t ? '!bg-mari' : ''}`} onClick={() => setSlot(t)}>{t}</button>)}</div><label className="text-xs flex gap-2"><input type="checkbox" defaultChecked /> I consent to a counselling session and will follow community guidelines.</label><button className="btn-s" onClick={book}>Submit request</button></div>}</div>
}
export function Messages() {
  const { s, set } = useStore(); const [sel, setSel] = useState<string>(s.conns[0]?.seniorId || ''); const [t, setT] = useState('')
  const conn = s.conns.find((c: any) => c.seniorId === sel); const list = s.msgs[sel] || []
  const setStatus = (st: string) => set((p: any) => ({ conns: p.conns.map((c: any) => c.seniorId === sel ? { ...c, status: st } : c) }))
  const send = () => { if (!t.trim() || conn?.status !== 'accepted') return; set((p: any) => ({ msgs: { ...p.msgs, [sel]: [...(p.msgs[sel] || []), { from: 'me', text: t, at: new Date().toLocaleString() }] } })); setT('') }
  if (!s.conns.length) return <Empty text="No conversations yet. Send a message request from a senior's profile." />
  return <div className="grid md:grid-cols-3 gap-4"><div className="card space-y-1">{s.conns.map((c: any) => <button key={c.id} onClick={() => setSel(c.seniorId)} className={`w-full text-left p-2 rounded-lg ${sel === c.seniorId ? 'bg-aub-100' : ''}`}>{seniors.find(x => x.id === c.seniorId)?.name}<span className="badge ml-2">{c.status}</span></button>)}</div>
    <div className="card md:col-span-2 space-y-2">{!conn ? <p>Select a conversation.</p> : <>
      <p className="text-sm">Status: <b>{conn.status}</b> {conn.status === 'blocked' && '– blocked'}</p>
      {conn.status === 'pending' && <div className="flex gap-2 items-center"><span className="badge">Prototype preview</span><button className="btn-s" onClick={() => setStatus('accepted')}>Simulate senior accepting</button><button className="btn-o" onClick={() => setStatus('declined')}>Simulate decline</button></div>}
      {conn.status === 'declined' && <p className="text-sm">This request was declined.</p>}
      <div className="min-h-[160px] space-y-1">{list.map((m: any, i: number) => <div key={i} className="ml-auto max-w-[80%] bg-aub text-white rounded-xl px-3 py-1 text-sm">{m.text}<div className="text-[10px] opacity-70">{m.at}</div></div>)}</div>
      <div className="flex gap-2"><input className="inp" disabled={conn.status !== 'accepted'} value={t} onChange={e => setT(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Type a message" /><button className="btn-p" onClick={send}>Send</button></div>
      <div className="flex gap-3 text-xs"><button className="text-red-600" onClick={() => { setStatus('blocked'); alert('User blocked.') }}>Block</button><button className="text-red-600" onClick={() => { set((p: any) => ({ reports: [...p.reports, { id: 'r' + Date.now(), what: 'Chat with ' + sel }] })); alert('Reported to admins.') }}>Report</button></div></>}</div></div>
}
export function Sessions() {
  const { s, set } = useStore(); const [call, setCall] = useState<any>(null)
  const upd = (id: string, st: string) => set((p: any) => ({ sessions: p.sessions.map((x: any) => x.id === id ? { ...x, status: st } : x) }))
  if (call) return <div className="card text-center space-y-3 py-12"><span className="badge">Simulated session – no real video call</span><h2 className="h2">Session with {seniors.find(x => x.id === call.seniorId)?.name}</h2><div className="grid grid-cols-2 gap-3 max-w-md mx-auto"><div className="h-28 rounded-xl bg-aub text-white grid place-items-center">You</div><div className="h-28 rounded-xl bg-mari grid place-items-center">Senior</div></div><button className="btn-s" onClick={() => { upd(call.id, 'Completed'); setCall(null) }}>End Session</button></div>
  return <div className="space-y-3"><h1 className="h2">Video Counselling</h1>{!s.sessions.length && <Empty text="No sessions yet. Request one from a senior's profile." />}
    {s.sessions.map((x: any) => <div key={x.id} className="card flex flex-wrap items-center gap-2 justify-between"><span>{seniors.find(y => y.id === x.seniorId)?.name} · {x.slot} · <span className="badge">{x.status}</span></span><span className="flex gap-2">{x.status === 'Requested' && <><button className="btn-o" onClick={() => upd(x.id, 'Confirmed')}>Preview: senior accepts</button><button className="btn-o" onClick={() => upd(x.id, 'Declined')}>Preview: senior declines</button></>}{x.status === 'Confirmed' && <button className="btn-p" onClick={() => setCall(x)}>Join Session</button>}{['Requested', 'Confirmed'].includes(x.status) && <button className="btn-o" onClick={() => upd(x.id, 'Cancelled')}>Cancel</button>}</span></div>)}</div>
}
