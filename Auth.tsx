import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Logo } from '../components/ui'
import Photo from '../components/Photo'
import { useStore, homeFor, hashPassword, Role } from '../context/Store'
function AuthShell({ children, quote }: { children: any; quote: string }) {
  return <div className="mx-auto my-10 grid max-w-5xl overflow-hidden rounded-2xl border border-ice-200 bg-ice-50 shadow-float md:grid-cols-5">
    <div className="relative hidden min-h-[520px] md:col-span-2 md:block"><Photo src="auth-campus.jpg" alt="Campus at dusk" className="absolute inset-0 h-full w-full" /><div className="absolute inset-0 bg-gradient-to-t from-aub-900/95 via-aub-900/40 to-aub-900/20" /><div className="absolute inset-x-0 bottom-0 space-y-2 p-8 text-ice"><Logo to="/" light /><p className="font-hero text-3xl font-medium italic leading-snug">{quote}</p></div></div>
    <div className="space-y-3 p-8 md:col-span-3 md:p-10">{children}</div></div>
}
export function Signup() {
  const { s, set, me } = useStore(); const nav = useNavigate(); const [created, setCreated] = useState(false)
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '', role: 'student' as Role }); const [show, setShow] = useState(false); const [err, setErr] = useState('')
  if (me && !created) return <Navigate to={homeFor(me.role)} replace />
  const submit = async (e: any) => { e.preventDefault()
    if (!['student', 'current', 'alumni'].includes(f.role)) return setErr('Invalid role.')
    if (f.name.trim().length < 2) return setErr('Please enter your full name.')
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Enter a valid email address.')
    if (f.password.length < 6) return setErr('Password must be at least 6 characters.')
    if (f.password !== f.confirm) return setErr('Passwords do not match.')
    if (s.users.some((u: any) => u.email.toLowerCase() === f.email.toLowerCase())) return setErr('An account with this email already exists.')
    const id = 'u' + Date.now(); let hash = ''
    try { hash = await hashPassword(f.password, id) } catch { return setErr('Please open the app on localhost or HTTPS.') }
    setCreated(true); set((p: any) => ({ users: [...p.users, { id, name: f.name, email: f.email, salt: id, hash, role: f.role, verified: 'none', profile: {} }], me: id })); nav('/setup') }
  return <AuthShell quote="Don’t just choose a college. Understand it first."><h1 className="h2">Create your account</h1>
    <form onSubmit={submit} className="space-y-3"><input className="inp" placeholder="Full Name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /><input className="inp" placeholder="Email Address" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
      <div className="relative"><input className="inp" type={show ? 'text' : 'password'} placeholder="Password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} /><button type="button" className="absolute right-3 top-2.5" onClick={() => setShow(!show)}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
      <input className="inp" type={show ? 'text' : 'password'} placeholder="Confirm Password" value={f.confirm} onChange={e => setF({ ...f, confirm: e.target.value })} />
      <select className="inp" value={f.role} onChange={e => setF({ ...f, role: e.target.value as Role })}><option value="student">Aspiring Student</option><option value="current">Current College Student</option><option value="alumni">Alumni</option></select>
      <p className="text-xs text-slate-500">Selecting Current Student/Alumni does not make you verified – an admin must approve your verification.</p>
      {err && <p className="text-red-600 text-sm">{err}</p>}<button className="btn-p w-full">Create Account</button></form>
    <p className="text-sm">Already have an account? <Link className="font-bold text-aub underline decoration-mari underline-offset-4" to="/login">Login</Link></p></AuthShell>
}
export function Login() {
  const { s, set } = useStore(); const nav = useNavigate()
  const [f, setF] = useState({ email: '', password: '' }); const [err, setErr] = useState('')
  const submit = async (e: any) => { e.preventDefault()
    const u = s.users.find((x: any) => x.email.toLowerCase() === f.email.trim().toLowerCase())
    try { if (!u || u.hash !== await hashPassword(f.password, u.salt)) return setErr('Invalid email or password.') } catch { return setErr('Please open the app on localhost or HTTPS.') }
    set({ me: u.id }); nav(homeFor(u.role)) }
  return <AuthShell quote="Know your college. Own your future."><h1 className="h2">Welcome back</h1>
    <form onSubmit={submit} className="space-y-3"><input className="inp" placeholder="Email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /><input className="inp" type="password" placeholder="Password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
      {err && <p className="text-red-600 text-sm">{err}</p>}<button className="btn-p w-full">Login</button></form>
    <div className="flex justify-between text-sm"><button className="text-aub font-bold" onClick={() => alert('Password reset is not available in this prototype.')}>Forgot Password</button><Link className="text-aub font-bold" to="/signup">Create Account</Link></div>
    <p className="text-xs text-slate-500 bg-mari-100 rounded-lg p-2">Prototype admin login: admin@collexa.demo / admin123</p></AuthShell>
}
const steps = [['Personal Information', ['State', 'City']], ['Academic Information', ['Class 12 board', 'Class 12 percentage', 'Passing year']], ['Entrance Examination', ['Exam name', 'Score / percentile', 'Exam year']], ['Academic Preferences', ['Preferred degree', 'Preferred course', 'Specialisation']], ['Budget and Location', ['Annual budget (₹)', 'Preferred states', 'Hostel required (yes/no)']], ['Career Interests', ['Interests (e.g. Technology, Design)']]] as [string, string[]][]
export function Setup() {
  const { me, set } = useStore(); const nav = useNavigate(); const [i, setI] = useState(0); const [d, setD] = useState<any>(me?.profile || {})
  const done = () => { set((p: any) => ({ users: p.users.map((u: any) => u.id === me!.id ? { ...u, profile: d } : u) })); nav(homeFor(me!.role)) }
  if (me!.role !== 'student') return <div className="max-w-lg mx-auto card space-y-3"><h1 className="h2">Set up your profile</h1><input className="inp" placeholder="College" onChange={e => setD({ ...d, college: e.target.value })} /><input className="inp" placeholder="Course" onChange={e => setD({ ...d, course: e.target.value })} /><input className="inp" placeholder="Academic year / graduation year" onChange={e => setD({ ...d, year: e.target.value })} /><button className="btn-p w-full" onClick={done}>Save and continue</button></div>
  return <div className="max-w-lg mx-auto card space-y-3"><p className="text-xs text-slate-500">Step {i + 1} of {steps.length}</p><div className="h-2 bg-ice-200 rounded"><div className="h-2 bg-mari rounded" style={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>
    <h1 className="h2">{steps[i][0]}</h1>{steps[i][1].map(k => <input key={k} className="inp" placeholder={k + ' (optional)'} value={d[k] || ''} onChange={e => setD({ ...d, [k]: e.target.value })} />)}
    <div className="flex justify-between"><button className="btn-o" disabled={!i} onClick={() => setI(i - 1)}>Back</button><div className="flex gap-2"><button className="btn-o" onClick={done}>Skip for now</button>{i < steps.length - 1 ? <button className="btn-p" onClick={() => setI(i + 1)}>Next</button> : <button className="btn-p" onClick={done}>Finish</button>}</div></div></div>
}
