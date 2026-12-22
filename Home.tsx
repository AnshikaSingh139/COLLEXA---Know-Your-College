import { ReactNode, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Play, MessageCircle } from 'lucide-react'
import Photo from '../components/Photo'
import { Portrait } from '../components/Scene'
import { colleges, scholarships } from '../data/db'
import { coverOf } from '../data/media'
import { inr } from '../components/ui'

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 }); io.observe(el); return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ transitionDelay: delay + 'ms' }} className={`reveal ${className}`}>{children}</div>
}
const Rule = () => <span className="mb-5 block h-px w-14 bg-mari" />
export default function Home() {
  const { hash } = useLocation()
  useEffect(() => { if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50); else window.scrollTo(0, 0) }, [hash])
  return <div className="overflow-x-hidden">
    {/* 1. HERO */}
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 pt-14 lg:grid-cols-12 lg:pt-20">
      <div className="fade-up space-y-7 lg:col-span-6">
        <p className="eyebrow">Discover · Experience · Decide</p>
        <h1 className="font-hero text-5xl font-semibold leading-[0.98] text-aub sm:text-6xl xl:text-[5.4rem]">Your Future Deserves <em className="font-medium text-aub-700">More Than a College Brochure.</em></h1>
        <p className="max-w-xl text-lg leading-relaxed text-slate-600">Discover colleges, uncover authentic student experiences, connect with seniors and make your next big decision with confidence.</p>
        <div className="flex flex-wrap gap-3"><Link to="/signup" className="btn-p !px-7 !py-3">Explore Your Future <ArrowRight size={16} /></Link><Link to="/#how" className="btn-o !px-7 !py-3">How It Works</Link></div>
        <div className="flex items-center gap-4 border-t border-ice-200 pt-5 text-xs text-slate-500"><span className="flex -space-x-2">{['Aarav Mehta', 'Meera Nair', 'Kabir Sharma', 'Isha Verma'].map(n => <Portrait key={n} name={n} className="h-9 w-9 rounded-full ring-2 ring-ice" />)}</span><span>Course-matched guidance from seniors and alumni</span></div></div>
      <div className="relative h-[460px] sm:h-[580px] lg:col-span-6" aria-label="Campus collage">
        <div className="absolute right-0 top-0 h-[78%] w-[62%] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-mari/60 p-2 shadow-float"><Photo src="hero-campus.jpg" alt="University campus building" className="h-full w-full rounded-t-[999px] rounded-b-xl" /></div>
        <div className="absolute bottom-0 left-0 h-[46%] w-[52%] overflow-hidden rounded-2xl border-4 border-ice shadow-float"><Photo src="hero-library.jpg" alt="Library reading room" className="h-full w-full" /></div>
        <div className="absolute bottom-[8%] right-[2%] h-[26%] w-[34%] overflow-hidden rounded-2xl border-4 border-ice shadow-float"><Photo src="hero-students.jpg" alt="Campus festival" className="h-full w-full" /></div>
        <div className="animate-float absolute left-0 top-[14%] max-w-[13rem] rounded-xl border border-mari/50 bg-ice-50/95 p-4 shadow-float"><p className="eyebrow !text-[9px]">Signature feature</p><p className="mt-1 font-display text-lg leading-tight text-aub">Reality Check</p><p className="text-xs text-slate-500">Official claims beside student experiences</p></div>
        <div className="animate-float absolute left-[30%] top-[52%] flex items-center gap-2 rounded-full bg-aub px-4 py-2 text-xs font-semibold text-ice shadow-float" style={{ animationDelay: '2s' }}><Play size={12} className="text-gilt" /> Virtual campus tours</div></div>
    </section>

    {/* 2. WHAT IS COLLEXA */}
    <section id="about" className="scroll-mt-20 bg-beige/70 py-24"><div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-12">
      <Reveal className="md:col-span-5"><div className="overflow-hidden rounded-t-[999px] rounded-b-2xl border border-mari/60 p-2"><Photo src="about-campus.jpg" alt="Campus walkway" className="h-[440px] w-full rounded-t-[999px] rounded-b-xl" /></div></Reveal>
      <Reveal className="space-y-5 md:col-span-7 md:pl-10" delay={120}><p className="eyebrow">What is COLLEXA?</p><Rule />
        <h2 className="font-hero text-4xl font-semibold leading-tight text-aub md:text-5xl">A student-first platform that shows you what a college promises — and what studying there is really like.</h2>
        <p className="max-w-xl text-slate-600">COLLEXA brings college information, authentic student perspectives and guidance from seniors into one place, so your decision rests on more than advertising.</p>
        <p className="max-w-xl border-l-2 border-mari pl-4 text-xs leading-relaxed text-slate-500">COLLEXA currently features illustrative university profiles and sample student experiences as part of its prototype environment. Institutional information and experiences will be integrated with verified sources as the platform expands.</p></Reveal></div></section>

    {/* 3. WHY STUDENTS NEED COLLEXA */}
    <section className="mx-auto max-w-5xl px-4 py-24">
      <Reveal><p className="eyebrow">Why students need COLLEXA</p><h2 className="mt-4 max-w-3xl font-hero text-4xl font-semibold leading-tight text-aub md:text-5xl">The brochure tells one side. Choosing well needs the rest.</h2></Reveal>
      <div className="mt-12 divide-y divide-mari/40 border-y border-mari/40">{[['I', 'Brochures show the best angle', 'Official websites and ads cover the basics, but rarely how teaching, hostels or campus culture feel day to day.'], ['II', 'Real voices are hard to find', 'Honest student experiences are scattered and hard to trust. You deserve perspectives you can tell apart from marketing.'], ['III', 'Guidance should come from someone who has been there', 'Talking to a senior in your own course answers questions no listing page can.']].map(([n, t, d], i) => <Reveal key={n} delay={i * 100} className="grid gap-3 py-8 md:grid-cols-12"><span className="font-hero text-4xl italic text-mari md:col-span-2">{n}.</span><h3 className="font-display text-2xl font-semibold text-aub md:col-span-5">{t}</h3><p className="text-slate-600 md:col-span-5">{d}</p></Reveal>)}</div></section>

    {/* 4. DISCOVER → EXPERIENCE → DECIDE */}
    <section id="how" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16">
      <Reveal><p className="eyebrow">How it works</p><h2 className="mt-4 font-hero text-4xl font-semibold text-aub md:text-5xl">Discover → Experience → Decide</h2></Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">{[['Discover', 'Find colleges that match your interests, eligibility and budget, with courses, fees and admission details.', 'campus-aerial.jpg', 'md:mt-0'], ['Experience', 'See campuses virtually, read student experiences and talk to seniors in your course.', 'student-life.jpg', 'md:mt-14'], ['Decide', 'Compare colleges, explore scholarships, estimate real costs and keep a personal shortlist.', 'graduation.jpg', 'md:mt-28']].map(([t, d, img, off], i) => <Reveal key={t} delay={i * 150} className={off}><article className="group relative h-[420px] overflow-hidden rounded-2xl"><Photo src={img} alt={t} className="h-full w-full transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-aub-900/95 via-aub-900/40 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6 text-ice"><span className="font-hero text-5xl italic text-gilt">0{i + 1}</span><h3 className="font-display text-2xl font-semibold">{t}</h3><p className="mt-2 text-sm text-ice/80">{d}</p></div></article></Reveal>)}</div></section>

    {/* 5. REALITY CHECK */}
    <section className="my-24 bg-aub-900 py-24 text-ice"><div className="mx-auto grid max-w-7xl items-center gap-14 px-4 lg:grid-cols-2">
      <Reveal className="space-y-5"><p className="eyebrow !text-gilt">Signature feature</p><h2 className="font-hero text-5xl font-semibold leading-[1.02] md:text-6xl">Look beyond the brochure.</h2><p className="max-w-lg text-ice/75">Reality Check places what a college officially states next to what students describe — in separate panels, with dates and sources, so opinion is never passed off as fact.</p><ul className="space-y-1 text-sm text-ice/70"><li>— Official information and student experiences, always kept apart</li><li>— Review dates shown; reports go to moderation</li></ul></Reveal>
      <Reveal delay={150} className="relative"><div className="rounded-xl bg-beige p-7 text-aub-900 shadow-float"><p className="eyebrow !text-aub-700">Official information</p><p className="mt-3 font-hero text-2xl font-medium leading-snug">“Modern laboratories with advanced equipment.”</p></div>
        <div className="relative z-10 mx-auto -my-4 grid h-11 w-11 place-items-center rounded-full border border-mari bg-aub-900 font-hero text-sm italic text-gilt">vs</div>
        <div className="ml-8 rounded-xl border border-mari/50 bg-white/5 p-7"><p className="eyebrow !text-gilt">What students say</p><p className="mt-3 font-hero text-2xl font-medium leading-snug">“Equipment access varied from lab to lab and semester to semester.”</p></div>
        <p className="mt-3 text-xs text-ice/50">Illustrative example.</p></Reveal></div></section>

    {/* 6. CONNECT WITH SENIORS */}
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 lg:grid-cols-2">
      <Reveal className="relative h-[400px]"><div className="absolute inset-0 rounded-2xl bg-beige/70" />
        <div className="absolute left-8 top-8 flex -space-x-3">{['Aarav Mehta', 'Meera Nair', 'Kabir Sharma', 'Isha Verma', 'Dev Iyer'].map(n => <Portrait key={n} name={n} className="h-16 w-16 rounded-full ring-4 ring-beige" />)}</div>
        <div className="animate-float absolute left-6 right-16 top-36 rounded-2xl rounded-tl-sm border border-ice-200 bg-ice-50 p-4 text-sm shadow-float"><b className="font-display text-aub">Aspiring student</b><p className="text-slate-600">What is the first year of this course really like?</p></div>
        <div className="animate-float absolute left-20 right-6 top-64 rounded-2xl rounded-tr-sm bg-aub p-4 text-sm text-ice shadow-float" style={{ animationDelay: '2s' }}><b className="flex items-center gap-1 font-display text-gilt"><BadgeCheck size={14} /> Senior mentor · same course</b><p>Happy to walk you through it.</p></div>
        <p className="absolute bottom-3 left-8 text-xs text-slate-500">Illustrative conversation.</p></Reveal>
      <Reveal delay={120} className="space-y-5"><p className="eyebrow">Connect with seniors</p><Rule /><h2 className="font-hero text-4xl font-semibold leading-tight text-aub md:text-5xl">Get guidance from someone who has been there.</h2><p className="max-w-lg text-slate-600">Chat with current students and alumni from your preferred course — matched by course, with a verification status that an administrator reviews.</p><div className="flex flex-wrap gap-2 text-sm"><span className="badge"><MessageCircle size={12} /> Text chat</span><span className="badge"><Play size={12} /> Video counselling</span><span className="badge"><BadgeCheck size={12} /> Admin-reviewed verification</span></div><Link to="/signup" className="btn-p">Join to connect <ArrowRight size={16} /></Link></Reveal></section>

    {/* 7. VIRTUAL TOURS */}
    <section className="mx-auto max-w-7xl px-4 py-16">
      <Reveal className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Virtual campus tours</p><h2 className="mt-4 font-hero text-4xl font-semibold text-aub md:text-5xl">Walk the campus before you join.</h2></div><p className="max-w-xs text-sm text-slate-500">Official views and students’ own perspectives. Full tours open after you sign up.</p></Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 md:h-[520px] md:grid-cols-6 md:grid-rows-2">{[['tour-main.jpg', 'Main campus', 'md:col-span-3 md:row-span-2 h-60 md:h-auto'], ['tour-library.jpg', 'Library', 'md:col-span-3 h-44 md:h-auto'], ['tour-hostel.jpg', 'Hostel life', 'md:col-span-1 h-44 md:h-auto'], ['tour-lab.jpg', 'Laboratories', 'md:col-span-1 h-44 md:h-auto'], ['tour-fest.jpg', 'Festivals', 'md:col-span-1 h-44 md:h-auto']].map(([src, cap, cls], i) => <Reveal key={src} delay={i * 80} className={`group relative overflow-hidden rounded-2xl ${cls}`}><Photo src={src} alt={cap} className="h-full w-full transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-aub-900/75 via-transparent" /><span className="absolute bottom-3 left-4 flex items-center gap-2 text-sm font-medium text-ice"><Play size={12} /> {cap}</span></Reveal>)}</div></section>

    {/* 8. FEATURED COLLEGES */}
    <section className="mx-auto max-w-7xl px-4 py-16">
      <Reveal className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Featured colleges</p><h2 className="mt-4 font-hero text-4xl font-semibold text-aub md:text-5xl">Explore popular colleges.</h2></div><Link to="/signup" className="btn-o">Sign up to explore all <ArrowRight size={14} /></Link></Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-3">{colleges.slice(0, 3).map((c, i) => <Reveal key={c.id} delay={i * 120}><Link to="/signup" className="group block overflow-hidden rounded-2xl border border-ice-200 bg-ice-50 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-float"><div className="h-52 overflow-hidden"><Photo src={coverOf(c.id)} alt={c.name} className="h-full w-full transition duration-700 group-hover:scale-105" /></div><div className="space-y-1 p-5"><p className="eyebrow !text-[10px]">{c.type} · {c.city}</p><h3 className="font-display text-xl font-semibold text-aub">{c.name}</h3><p className="text-sm text-slate-500">{c.courses.slice(0, 2).map(x => x.name).join(' · ')} · from {inr(Math.min(...c.courses.map(x => x.fee)))}/yr</p></div></Link></Reveal>)}</div></section>

    {/* 9. SCHOLARSHIP FINDER */}
    <section className="bg-beige/70 py-24"><div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2">
      <Reveal className="space-y-5"><p className="eyebrow">Scholarship Finder</p><Rule /><h2 className="font-hero text-4xl font-semibold leading-tight text-aub md:text-5xl">Your education deserves every opportunity.</h2><p className="max-w-lg text-slate-600">Explore scholarships and financial assistance matched to your course, state and family income.</p><Link to="/signup" className="btn-p">Find Scholarships <ArrowRight size={16} /></Link></Reveal>
      <Reveal delay={120} className="divide-y divide-mari/40 rounded-2xl border border-mari/40 bg-ice-50">{scholarships.slice(0, 3).map(x => <div key={x.id} className="flex items-center justify-between gap-4 p-5"><div><p className="font-display text-lg text-aub">{x.name}</p><p className="text-xs text-slate-500">{x.type} · {x.provider}</p></div><b className="whitespace-nowrap font-hero text-xl text-aub-700">{x.amount}</b></div>)}</Reveal></div></section>

    {/* 10. FINAL CTA */}
    <section className="mx-auto max-w-7xl px-4 pt-24"><div className="relative overflow-hidden rounded-2xl"><Photo src="cta-graduation.jpg" alt="Graduation ceremony" className="absolute inset-0 h-full w-full" /><div className="absolute inset-0 bg-aub-900/85" />
      <div className="relative space-y-6 px-6 py-20 text-center text-ice md:py-28"><p className="eyebrow !text-gilt">Get started</p><h2 className="mx-auto max-w-3xl font-hero text-4xl font-semibold leading-tight md:text-6xl">Don’t just choose a college. Understand it first.</h2><p className="mx-auto max-w-xl text-ice/75">Create a free account to explore colleges, student experiences and seniors.</p><div className="flex flex-wrap justify-center gap-3"><Link to="/signup" className="btn !bg-mari !px-8 !py-3 !text-aub-900 hover:!bg-gilt">Get Started</Link><Link to="/login" className="btn !px-8 !py-3 border border-ice/40 text-ice hover:bg-white/10">Login</Link></div></div></div></section>
  </div>
}
