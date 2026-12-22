import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { colleges, getCollege, categories, claimFor, reviewsFor } from '../data/db'
import { media, GALLERY_CATS, TOUR_CATS, categoryMedia, coverOf } from '../data/media'
import { Section, Empty } from '../components/ui'
import { Gallery, VideoPlayer, Slide } from '../components/Media'
import Photo from '../components/Photo'
import { Portrait } from '../components/Scene'
import { useStore } from '../context/Store'
const studentCats = ['A Day in My College', 'Hostel Life', 'Classroom Experience', 'College Festivals', 'Campus Food', 'Lab Experience', 'Student Activities', 'Campus Environment']
const thumbCat: Record<string, string> = { 'A Day in My College': 'campus', 'Hostel Life': 'hostel', 'Lab Experience': 'laboratories' }
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')
// Scenes used by the sample tour for each tour category (real photos named like these replace the illustrations automatically).
const tourSlides = (id: string, cat: string, caption: string): Slide[] => {
  const base = cat === 'Campus Walkthrough' ? 'campus' : cat === 'Sports Facilities' ? 'sports' : slug(cat)
  const names = cat === 'Campus Walkthrough' ? ['campus', 'aerial', 'academic-buildings', 'student-life'] : [base, base + '-2', base + '-3']
  return names.map((n, i) => ({ src: `colleges/${id}/${n}.jpg`, caption: i === 0 ? caption : `${cat} – view ${i + 1}` }))
}
function CollegePicker({ onPick }: { onPick: (id: string) => void }) {
  return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{colleges.map(c => <button key={c.id} onClick={() => onPick(c.id)} className="group relative h-60 overflow-hidden rounded-2xl text-left shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-float"><Photo src={coverOf(c.id)} alt={c.name} className="h-full w-full transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-aub-900/90 via-transparent to-transparent" /><span className="absolute inset-x-5 bottom-4 text-ice"><b className="block font-display text-lg">{c.name}</b><span className="text-xs text-ice/70">{c.city}, {c.state}</span></span></button>)}</div>
}
export function Tours() {
  const [q, setQ] = useSearchParams(); const col = getCollege(q.get('college') || ''); const { s, set, me, guard } = useStore()
  const [cat, setCat] = useState<string>(TOUR_CATS[0]); const [f, setF] = useState({ title: '', cat: studentCats[0] })
  const canUpload = !!me && (me.role === 'current' || me.role === 'alumni')
  const m = col ? media[col.id] : null; const video = m?.videos.find(v => v.category === cat)
  const approved = col ? s.videos.filter((v: any) => v.status === 'approved' && v.kind !== 'text' && v.collegeId === col.id) : []
  return <div className="space-y-8"><div><p className="eyebrow">Virtual campus experience</p><h1 className="h2 !mt-2">Explore Campus Life Before You Step Inside.</h1><p className="mt-2 max-w-2xl text-slate-600">Walk through each campus, then hear how students experience it.</p></div>
    <select className="inp max-w-sm" aria-label="College" value={col?.id || ''} onChange={e => setQ(e.target.value ? { college: e.target.value } : {})}><option value="">Select a college…</option>{colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
    {!col || !m || !video ? <><Empty text="Choose a campus to begin its virtual tour." /><CollegePicker onPick={id => setQ({ college: id })} /></> : <>
      <section className="grid gap-6 lg:grid-cols-3"><div className="space-y-3 lg:col-span-2"><VideoPlayer key={video.id} v={video} slides={tourSlides(col.id, cat, video.title)} /><div><h2 className="font-display text-2xl font-semibold text-aub">{video.title}</h2><p className="text-sm text-slate-600">{video.desc}</p></div></div>
        <div className="card space-y-1 !p-3"><p className="px-3 pt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-mari-600">Campus experience</p>{TOUR_CATS.map((t, i) => <button key={t} onClick={() => setCat(t)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${cat === t ? 'bg-aub text-ice-50' : 'text-aub hover:bg-beige/60'}`}><span className={`font-hero text-lg italic ${cat === t ? 'text-gilt' : 'text-mari'}`}>{i + 1}</span>{t}</button>)}</div></section>
      <Section title={`Official campus view – ${col.name}`} right={<Link to={`/colleges/${col.id}`} className="btn-o !min-h-[2rem] !px-3 !py-1 text-xs">College profile <ArrowRight size={14} /></Link>}><Gallery items={m.gallery} cats={GALLERY_CATS} /></Section>
      <Section title="Campus through students' eyes"><p className="text-sm text-slate-500">Videos shared by students, shown with the student’s course and date.</p>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{[...m.studentVideos.map(v => ({ id: v.id, title: v.title, by: v.student, course: v.course, date: v.date, src: v.src, poster: `colleges/${col.id}/${thumbCat[v.category] || 'student-life'}.jpg` })), ...approved.map((v: any) => ({ id: v.id, title: v.title, by: v.by, course: '', date: v.date, src: undefined, poster: `colleges/${col.id}/student-life.jpg` }))].map(v => <div key={v.id} className="space-y-2"><VideoPlayer v={{ title: v.title, src: v.src, poster: v.poster }} slides={[{ src: v.poster, caption: v.title }, { src: v.poster.replace('.jpg', '-2.jpg'), caption: `${v.title} – view 2` }]} /><p className="flex items-center gap-2 text-sm"><Portrait name={v.by} className="h-8 w-8 rounded-full" /><span><b className="font-display text-aub">{v.title}</b><br /><span className="text-xs text-slate-500">{v.by}{v.course ? ' · ' + v.course : ''} · {v.date}</span></span></p></div>)}</div></Section>
      {canUpload && <Section title="Submit a campus video (moderated)"><div className="grid gap-2 sm:grid-cols-3"><input className="inp" placeholder="Video title" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} /><select className="inp" onChange={e => setF({ ...f, cat: e.target.value })}>{studentCats.map(c => <option key={c}>{c}</option>)}</select><button className="btn-p" onClick={() => { if (!guard() || !f.title) return; set((p: any) => ({ videos: [...p.videos, { id: 'v' + Date.now(), title: f.title, cat: f.cat, collegeId: col.id, by: me!.name, date: new Date().toLocaleDateString(), status: 'pending' }] })); setF({ ...f, title: '' }); alert('Submitted. It stays pending until an admin approves it.') }}>Submit</button></div><p className="text-xs text-slate-500">Prototype: video files are not uploaded; only the title and category are stored for moderation.</p></Section>}</>}</div>
}
export function Reality() {
  const [q, setQ] = useSearchParams(); const col = getCollege(q.get('college') || ''); const [cat, setCat] = useState(categories[0]); const { set } = useStore()
  const report = (what: string) => { set((p: any) => ({ reports: [...p.reports, { id: 'r' + Date.now(), what }] })); alert('Thank you – reported for moderation.') }
  const m = col ? media[col.id] : null; const official = m ? m.gallery.filter(g => categoryMedia[cat].includes(g.category)).slice(0, 3) : []
  const revs = col ? reviewsFor(col, cat) : []; const cl = col ? claimFor(col, cat) : null
  const clips: Slide[] = revs.filter(r => r.photo).flatMap(r => [{ src: r.photo!.src, caption: r.photo!.caption }, { src: r.photo!.src.replace('.jpg', '-2.jpg'), caption: `${r.photo!.caption} – view 2` }])
  return <div className="space-y-8"><div><p className="eyebrow">Signature feature</p><h1 className="h2 !mt-2">Look Beyond the Brochure.</h1><p className="mt-2 text-slate-600">Compare what colleges officially communicate with what students experience.</p></div>
    <select className="inp max-w-sm" aria-label="College" value={col?.id || ''} onChange={e => setQ(e.target.value ? { college: e.target.value } : {})}><option value="">Select a college…</option>{colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
    {!col || !cl ? <><Empty text="Select a college to see Claim vs Experience." /><CollegePicker onPick={id => setQ({ college: id })} /></> : <>
      <div className="flex flex-wrap gap-x-6 gap-y-1 border-b border-ice-200">{categories.map(c => <button key={c} onClick={() => setCat(c)} className={`-mb-px border-b-2 py-3 text-sm font-medium transition ${cat === c ? 'border-mari text-aub' : 'border-transparent text-slate-500 hover:text-aub'}`}>{c}</button>)}</div>
      <div className="grid overflow-hidden rounded-2xl border border-ice-200 shadow-soft lg:grid-cols-2">
        <section className="space-y-4 bg-beige p-8"><p className="eyebrow !text-aub-700">Official college information</p><p className="font-hero text-3xl font-medium leading-snug text-aub-900">“{cl.text}”</p><p className="text-xs text-slate-600">Source: {cl.source}</p>
          {official.length > 0 && <div><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-600">Official media</p><div className="grid grid-cols-3 gap-2">{official.map(g => <figure key={g.src}><Photo src={g.src} alt={g.alt} className="h-24 w-full rounded-lg" /><figcaption className="mt-1 truncate text-[11px] text-slate-600">{g.caption}</figcaption></figure>)}</div></div>}</section>
        <section className="space-y-4 bg-aub-900 p-8 text-ice"><p className="eyebrow !text-gilt">Student experiences</p>
          {clips.length > 0 && <div><VideoPlayer key={cat + col.id} v={{ title: `Student walkthrough – ${cat}` }} slides={clips} /><p className="mt-1 text-[11px] text-ice/60">Student-submitted walkthrough · sample illustrated media</p></div>}
          {revs.map(r => <article key={r.id} className="space-y-2 rounded-xl bg-ice-50 p-4 text-sm text-ink"><div className="flex items-center gap-3"><Portrait name={r.name} className="h-10 w-10 shrink-0 rounded-full" /><p><b className="font-display text-aub">{r.name}</b><br /><span className="text-xs text-slate-500">{r.course} · {r.year} · {r.date}</span></p><span className="badge ml-auto">Student experience</span></div>
            <p className="text-slate-600">{r.text}</p>
            {r.photo && <figure><Photo src={r.photo.src} alt={r.photo.caption} className="h-32 w-full rounded-lg" /><figcaption className="mt-1 text-[11px] text-slate-500">Student-submitted photo · {r.photo.caption}</figcaption></figure>}
            <div className="flex items-center justify-between text-xs text-slate-500"><span>Individual opinion – experiences vary.</span><button className="font-semibold text-aub underline decoration-mari underline-offset-2" onClick={() => report('Review ' + r.id)}>Report</button></div></article>)}</section></div>
      <div className="flex flex-wrap gap-2"><Link className="btn-p" to={'/colleges/' + col.id}>Back to college profile</Link><Link className="btn-o" to="/shortlist">My Shortlist</Link></div></>}</div>
}
