import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { scholarships, allCourseNames, states } from '../data/db'
import { Empty, Demo } from '../components/ui'
import { useStore } from '../context/Store'
const exp = (d: string) => new Date(d) < new Date()
export function Scholarships() {
  const { s, toggle } = useStore(); const [f, setF] = useState({ course: '', state: '', income: '', type: '' }); const [res, setRes] = useState<any>(null)
  const find = () => setRes(scholarships.filter(x => (!f.course || x.courses.includes('All') || x.courses.includes(f.course)) && (!f.state || x.states.includes('All') || x.states.includes(f.state)) && (!f.income || +f.income <= x.maxIncome) && (!f.type || x.type === f.type)))
  return <div className="space-y-4"><h1 className="h2">Find Financial Support for Your Education.</h1>
    <div className="card grid sm:grid-cols-2 lg:grid-cols-5 gap-2"><select className="inp" onChange={e => setF({ ...f, course: e.target.value })}><option value="">Course</option>{allCourseNames.map(x => <option key={x}>{x}</option>)}</select><select className="inp" onChange={e => setF({ ...f, state: e.target.value })}><option value="">State</option>{states.map(x => <option key={x}>{x}</option>)}</select><input className="inp" placeholder="Family income ₹/yr" onChange={e => setF({ ...f, income: e.target.value })} />
      <select className="inp" onChange={e => setF({ ...f, type: e.target.value })}><option value="">All categories</option>{['Government', 'Private', 'University', 'State-Specific'].map(x => <option key={x}>{x}</option>)}</select><button className="btn-p" onClick={find}>Find Scholarships</button></div>
    {res && (res.length ? <div className="grid sm:grid-cols-2 gap-4">{res.map((x: any) => <div key={x.id} className="card space-y-1 text-sm"><b className="text-aub">{x.name}</b><p>{x.provider} · {x.type}</p><p>{x.amount}</p><p>Deadline: {x.deadline} {exp(x.deadline) && <span className="badge !bg-red-100 !text-red-700">Expired</span>}</p><p className="text-xs text-slate-500">Official application link not yet added.</p><div className="flex gap-2"><Link className="btn-s" to={'/scholarships/' + x.id}>View Details</Link><button className="btn-o" onClick={() => toggle('saved', x.id)}>{s.saved.includes(x.id) ? 'Saved ✓' : 'Save Scholarship'}</button></div></div>)}</div> : <Empty text="No scholarships found. Try broadening your criteria." />)}</div>
}
export function ScholarshipDetail() {
  const { id } = useParams(); const x = scholarships.find(y => y.id === id); const { s, toggle } = useStore()
  if (!x) return <Empty text="Scholarship not found." />
  return <div className="card space-y-2"><h1 className="h2">{x.name}</h1><p>Provider: {x.provider} ({x.type})</p><p>Amount: {x.amount}</p><p>Eligibility: {x.elig}; income up to ₹{x.maxIncome.toLocaleString('en-IN')}</p><p>Courses: {x.courses.join(', ')}</p><p>Documents: {x.docs.join(', ')}</p><p>Deadline: {x.deadline} {exp(x.deadline) && '(expired)'}</p>
    <div className="flex gap-2"><button className="btn-p" onClick={() => toggle('saved', x.id)}>{s.saved.includes(x.id) ? 'Saved ✓' : 'Save Scholarship'}</button><button className="btn-o" disabled>Apply on Official Website (link not yet added)</button><Link to="/scholarships" className="btn-o">Back</Link></div></div>
}
