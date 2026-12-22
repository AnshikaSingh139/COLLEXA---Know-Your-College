import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { colleges, getCollege, allCourseNames, states, scholarships, YEAR } from '../data/db'
import { CollegeCard, Section, Empty, inr, Demo } from '../components/ui'
import { useStore } from '../context/Store'
export function Recommend() {
  const [f, setF] = useState({ score: '', course: '', budget: '', state: '', interests: '' }); const [res, setRes] = useState<any>(null)
  const run = (e: any) => { e.preventDefault(); const sc = +f.score; if (!sc || sc > 100) return alert('Enter your score as a percentage (1-100).'); const bud = +f.budget || Infinity; const r: any = { Ambitious: [], Target: [], Safer: [] }
    colleges.forEach(c => c.courses.filter(x => (!f.course || x.name === f.course) && x.fee <= bud && (!f.state || c.state === f.state)).forEach(x => { const d = x.cutoff - sc; const k = d > 5 ? 'Ambitious' : d >= -5 ? 'Target' : 'Safer'; r[k].push({ c, x, why: `Historical cutoff ~${x.cutoff}% vs your ${sc}%; fee ${inr(x.fee)}/yr within budget.` }) })); setRes(r) }
  return <div className="space-y-4"><h1 className="h2">Find Colleges That Match Your Profile.</h1><p className="text-sm text-slate-600">Estimates based on historical cutoffs – not admission guarantees.</p>
    <form onSubmit={run} className="card grid sm:grid-cols-2 lg:grid-cols-3 gap-2"><input className="inp" placeholder="Class 12 / entrance score (%)" value={f.score} onChange={e => setF({ ...f, score: e.target.value })} />
      <select className="inp" value={f.course} onChange={e => setF({ ...f, course: e.target.value })}><option value="">Any course</option>{allCourseNames.map(x => <option key={x}>{x}</option>)}</select>
      <input className="inp" placeholder="Annual budget ₹ (optional)" value={f.budget} onChange={e => setF({ ...f, budget: e.target.value })} />
      <select className="inp" value={f.state} onChange={e => setF({ ...f, state: e.target.value })}><option value="">Any state</option>{states.map(x => <option key={x}>{x}</option>)}</select>
      <input className="inp" placeholder="Career interests" value={f.interests} onChange={e => setF({ ...f, interests: e.target.value })} /><button className="btn-p">Generate Recommendations</button></form>
    {res && Object.keys(res).map(k => <Section key={k} title={k + ' ' + (k === 'Safer' ? 'Options' : 'Colleges')}>{res[k].length ? <div className="grid sm:grid-cols-2 gap-3">{res[k].map((r: any) => <div key={r.c.id + r.x.name} className="border rounded-xl p-3 text-sm space-y-1"><b>{r.c.name}</b> – {r.x.name}<p>{r.c.city} · {inr(r.x.fee)}/yr · {r.x.elig}</p><p className="text-slate-500">{r.why}</p><Link className="btn-s" to={'/colleges/' + r.c.id}>View Details</Link></div>)}</div> : <Empty text="No matches in this group." />}</Section>)}</div>
}
export function Compare() {
  const { s, set, toggle } = useStore(); const [add, setAdd] = useState('')
  const cs = s.compare.map((id: string) => getCollege(id)).filter(Boolean)
  const rows: [string, (c: any) => any][] = [['Location', c => `${c.city}, ${c.state}`], ['Courses', c => c.courses.map((x: any) => x.name).join(', ')], ['Eligibility', c => c.courses[0].elig], ['Tuition (lowest–highest /yr)', c => `${inr(Math.min(...c.courses.map((x: any) => x.fee)))} – ${inr(Math.max(...c.courses.map((x: any) => x.fee)))}`], ['Hostel', c => c.hostel ? `Yes (${inr(c.hostelFee + c.messFee)}/yr incl. mess)` : 'Not available'], ['Placement', c => `Avg ${c.placement.avg} · highest ${c.placement.highest}`], ['Infrastructure', c => c.facilities.join(', ')], ['Campus life', c => c.clubs.join(', ')], ['Scholarships', c => scholarships.filter(x => x.collegeId === c.id).map(x => x.name).join(', ') || 'None listed']]
  return <div className="space-y-4"><h1 className="h2">Compare Colleges</h1><p className="text-sm text-slate-600">Side-by-side facts only – COLLEXA does not rank one college as universally better. </p>
    <div className="flex gap-2"><select className="inp max-w-xs" value={add} onChange={e => setAdd(e.target.value)}><option value="">Add a college…</option>{colleges.filter(c => !s.compare.includes(c.id)).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select><button className="btn-s" onClick={() => add && toggle('compare', add)}>Add</button></div>
    {cs.length < 2 ? <Empty text="Select at least two colleges to compare." /> : <div className="card overflow-x-auto"><table className="w-full text-sm"><thead><tr><th className="text-left p-2">Feature</th>{cs.map((c: any) => <th key={c.id} className="text-left p-2"><Link className="text-aub" to={'/colleges/' + c.id}>{c.name}</Link><button className="block text-xs text-red-600" onClick={() => toggle('compare', c.id)}>Remove</button><button className="block text-xs text-aub" onClick={() => toggle('shortlist', c.id)}>+ Shortlist</button></th>)}</tr></thead><tbody>{rows.map(([l, fn]) => <tr key={l} className="border-t align-top"><td className="p-2 font-semibold">{l}</td>{cs.map((c: any) => <td key={c.id} className="p-2">{fn(c)}</td>)}</tr>)}</tbody></table></div>}
    {cs.length >= 2 && <button className="btn-p" onClick={() => { set((p: any) => ({ savedComparisons: [...p.savedComparisons, s.compare] })); alert('Comparison saved to My Shortlist.') }}>Save comparison</button>}</div>
}
export function Cost() {
  const { s, set, me, guard } = useStore(); const [q] = useSearchParams(); const [cid, setCid] = useState(q.get('college') || colleges[0].id); const col = getCollege(cid)!
  const [cn, setCn] = useState(col.courses[0].name); const cur = col.courses.find(x => x.name === cn) || col.courses[0]
  const [o, setO] = useState<any>({}); const v = (k: string, d: number) => (o[k] !== undefined ? +o[k] : d)
  const dur = v('dur', cur.dur), tuition = v('tuition', cur.fee), hostel = v('hostel', col.hostelFee), mess = v('mess', col.messFee), transport = v('transport', 0), exam = v('exam', 0), other = v('other', col.other), sch = v('sch', 0)
  const T = tuition * dur, A = (hostel + mess) * dur, O = (transport + exam + other) * dur, total = T + A + O, fin = Math.max(0, total - sch)
  const fld = (k: string, l: string, d: number) => <label className="text-sm">{l}<input type="number" className="inp" value={o[k] ?? d} onChange={e => setO({ ...o, [k]: e.target.value })} /></label>
  const bars: [string, number][] = [['Tuition', T], ['Accommodation', A], ['Other', O]]
  return <div className="space-y-4"><h1 className="h2">Understand the Real Cost of Your College Education.</h1>
    <div className="card grid sm:grid-cols-2 gap-2"><select className="inp" value={cid} onChange={e => { setCid(e.target.value); setO({}); setCn(getCollege(e.target.value)!.courses[0].name) }}>{colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select><select className="inp" value={cn} onChange={e => { setCn(e.target.value); setO({}) }}>{col.courses.map(x => <option key={x.name}>{x.name}</option>)}</select></div>
    <p className="text-xs text-slate-500">Prefilled with the college’s published fees ({YEAR}); edit any field to use your own figures – edited values are your estimates.</p>
    <div className="card grid sm:grid-cols-3 gap-2">{fld('tuition', 'Tuition / yr', cur.fee)}{fld('hostel', 'Hostel / yr', col.hostelFee)}{fld('mess', 'Mess / yr', col.messFee)}{fld('transport', 'Transport / yr', 0)}{fld('exam', 'Exam fees / yr', 0)}{fld('other', 'Other / yr', col.other)}{fld('dur', 'Duration (years)', cur.dur)}{fld('sch', 'Scholarship total', 0)}</div>
    <div className="grid sm:grid-cols-3 gap-3">{bars.map(([l, n]) => <div key={l} className="card"><p className="text-xs">{l}</p><b className="text-xl text-aub">{inr(n)}</b><div className="h-2 bg-ice-200 rounded mt-2"><div className="h-2 bg-mari rounded" style={{ width: (total ? n / total * 100 : 0) + '%' }} /></div></div>)}</div>
    <div className="card bg-aub text-white"><p>Total estimated course cost: <b>{inr(total)}</b> · Scholarship deduction: <b>{inr(sch)}</b></p><p className="text-2xl font-hero font-semibold text-gilt">Estimated final cost: {inr(fin)} <span className="text-sm text-white">(≈ {inr(Math.round(fin / (dur || 1)))}/yr)</span></p></div>
    <button className="btn-p" onClick={() => { if (!guard()) return; set((p: any) => ({ costs: [...p.costs, { id: Date.now(), college: col.name, course: cn, final: fin }] })); alert('Estimate saved to My Shortlist.') }}>Save estimate</button></div>
}
type Msg = { from: 'me' | 'ai'; text: string }
function answer(q: string): string {
  const t = q.toLowerCase(); const course = allCourseNames.find(c => t.includes(c.toLowerCase()) || t.includes(c.toLowerCase().replace(/ /g, '')) || (t.includes('btech') && t.includes('cse') && c === 'BTech CSE'))
  if (/scholar/.test(t)) return 'Scholarships in the COLLEXA database: ' + scholarships.map(x => x.name).join('; ') + '. Use Scholarship Finder to match your profile. Verify details on official sites.'
  if (/hostel/.test(t)) return 'Hostel availability: ' + colleges.map(c => `${c.name}: ${c.hostel ? 'yes' : 'no'}`).join('; ') + '. For experiences, see Reality Check → Hostel Facilities.'
  if (/budget|fee|cost/.test(t)) return 'Annual tuition: ' + colleges.map(c => `${c.name}: ${inr(Math.min(...c.courses.map(x => x.fee)))}–${inr(Math.max(...c.courses.map(x => x.fee)))}`).join('; ') + '. Use the Cost Calculator for totals.'
  if (/eligib/.test(t) && course) { const x = colleges.flatMap(c => c.courses).find(y => y.name === course)!; return `${course} eligibility: ${x.elig}. Always confirm on the official admission page.` }
  if (course || /college|offer/.test(t)) return course ? `Colleges offering ${course}: ` + colleges.filter(c => c.courses.some(x => x.name === course)).map(c => c.name).join(', ') + '.' : 'Try asking about a course, e.g. "Which colleges offer BTech CSE?"'
  if (/differ|compare/.test(t)) return 'Use Compare Colleges to see two or more colleges side by side.'
  return "I don't have verified information to answer that. I can help with courses, fees, hostel availability, eligibility and scholarships from the COLLEXA database."
}
export function Ask() {
  const [m, setM] = useState<Msg[]>([{ from: 'ai', text: 'Hi! I am the COLLEXA assistant. I answer only from the COLLEXA database.' }]); const [t, setT] = useState('')
  const send = (x: string) => { if (!x.trim()) return; setM(p => [...p, { from: 'me', text: x }, { from: 'ai', text: answer(x) }]); setT('') }
  return <div className="space-y-3"><h1 className="h2">Ask COLLEXA. Get Clarity Before You Decide.</h1><span className="badge">Prototype assistant · answers from the COLLEXA database</span>
    <div className="flex gap-2 flex-wrap">{['Which colleges offer BTech CSE?', 'What is the eligibility for BSc Statistics?', 'Which colleges fit my budget?', 'What scholarships can I apply for?', 'How is the hostel experience?'].map(x => <button key={x} className="badge" onClick={() => send(x)}>{x}</button>)}</div>
    <div className="card space-y-2 min-h-[240px]">{m.map((x, i) => <div key={i} className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${x.from === 'me' ? 'ml-auto bg-aub text-white' : 'bg-ice'}`}>{x.text}</div>)}</div>
    <div className="flex gap-2"><input className="inp" value={t} onChange={e => setT(e.target.value)} onKeyDown={e => e.key === 'Enter' && send(t)} placeholder="Ask about colleges, fees, scholarships…" /><button className="btn-p" onClick={() => send(t)}>Send</button><button className="btn-o" onClick={() => setM([])}>Clear chat</button></div></div>
}
