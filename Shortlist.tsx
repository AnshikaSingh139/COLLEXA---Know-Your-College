import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCollege, scholarships } from '../data/db'
import { Empty, inr } from '../components/ui'
import { useStore } from '../context/Store'
const tabs = ['Saved Colleges', 'Saved Scholarships', 'Saved Comparisons', 'Cost Estimates', 'Counselling History', 'Admission Deadlines']
export default function Shortlist() {
  const { s, set, toggle } = useStore(); const nav = useNavigate(); const [t, setT] = useState(tabs[0])
  const cols = s.shortlist.map((id: string) => getCollege(id)).filter(Boolean)
  return <div className="space-y-4"><h1 className="h2">My Shortlist – Your College Decisions in One Place.</h1><div className="flex gap-2 flex-wrap">{tabs.map(x => <button key={x} onClick={() => setT(x)} className={`btn-o ${t === x ? '!bg-aub !text-white' : ''}`}>{x}</button>)}</div>
    {t === tabs[0] && (cols.length ? cols.map((c: any) => <div key={c.id} className="card flex flex-wrap justify-between gap-2"><span><b>{c.name}</b> · {c.city} · from {inr(Math.min(...c.courses.map((x: any) => x.fee)))}/yr</span><span className="flex gap-2"><Link className="btn-s" to={'/colleges/' + c.id}>View</Link><button className="btn-o" onClick={() => toggle('compare', c.id)}>Compare</button><Link className="btn-o" to={'/cost?college=' + c.id}>Calculate Cost</Link><button className="btn-o" onClick={() => toggle('shortlist', c.id)}>Remove</button></span></div>) : <Empty text="No saved colleges yet." />)}
    {t === tabs[1] && (s.saved.length ? s.saved.map((id: string) => { const x = scholarships.find(y => y.id === id)!; return <div key={id} className="card flex justify-between"><span>{x.name} · {x.deadline} · {x.elig}</span><span className="flex gap-2"><Link className="btn-s" to={'/scholarships/' + id}>View</Link><button className="btn-o" onClick={() => toggle('saved', id)}>Remove</button></span></div> }) : <Empty text="No saved scholarships." />)}
    {t === tabs[2] && (s.savedComparisons.length ? s.savedComparisons.map((a: string[], i: number) => <div key={i} className="card">{a.map(id => getCollege(id)?.name).join(' vs ')} <button className="btn-o ml-2" onClick={() => { set({ compare: a }); nav('/compare') }}>View Comparison</button></div>) : <Empty text="No saved comparisons." />)}
    {t === tabs[3] && (s.costs.length ? s.costs.map((x: any) => <div key={x.id} className="card">{x.college} – {x.course}: {inr(x.final)}</div>) : <Empty text="No cost estimates saved." />)}
    {t === tabs[4] && (s.sessions.length ? s.sessions.map((x: any) => <div key={x.id} className="card">{x.slot} – {x.status}</div>) : <Empty text="No counselling history." />)}
    {t === tabs[5] && (cols.some((c: any) => c.deadline) || s.saved.length ? <>{cols.filter((c: any) => c.deadline).map((c: any) => <div key={c.id} className="card">{c.name}: {c.deadline}</div>)}{s.saved.map((id: string) => { const x = scholarships.find(y => y.id === id)!; return <div key={id} className="card">{x.name}: {x.deadline}</div> })}</> : <Empty text="No deadlines for saved items." />)}</div>
}
