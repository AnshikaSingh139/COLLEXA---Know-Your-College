import { useEffect, useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight, Play, Pause, Maximize } from 'lucide-react'
import Photo from './Photo'
import { GalleryItem, TourVideo } from '../data/media'

export function Lightbox({ items, index, onClose, onNav }: { items: GalleryItem[]; index: number; onClose: () => void; onNav: (i: number) => void }) {
  const it = items[index]
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onNav((index + 1) % items.length); if (e.key === 'ArrowLeft') onNav((index - 1 + items.length) % items.length) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [index, items.length])
  if (!it) return null
  return <div role="dialog" aria-modal="true" aria-label={it.caption} className="fixed inset-0 z-50 flex flex-col bg-aub-900/95 p-4" onClick={onClose}>
    <div className="flex items-center justify-between text-white"><p className="text-sm">{index + 1} / {items.length} · {it.category}</p><button aria-label="Close" className="rounded-full bg-white/10 p-2 hover:bg-white/20" onClick={onClose}><X size={18} /></button></div>
    <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={e => e.stopPropagation()}>
      <button aria-label="Previous" className="absolute left-0 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" onClick={() => onNav((index - 1 + items.length) % items.length)}><ChevronLeft size={22} /></button>
      <Photo key={it.src} src={it.src} alt={it.alt} className="max-h-full max-w-full rounded-2xl !object-contain" />
      <button aria-label="Next" className="absolute right-0 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" onClick={() => onNav((index + 1) % items.length)}><ChevronRight size={22} /></button></div>
    <p className="pt-3 text-center text-sm text-white/90" onClick={e => e.stopPropagation()}>{it.caption}{it.credit ? <span className="text-white/60"> · {it.credit}</span> : null}</p></div>
}

export function Gallery({ items, cats }: { items: GalleryItem[]; cats?: readonly string[] }) {
  const [cat, setCat] = useState('All'); const [open, setOpen] = useState<number | null>(null)
  const shown = cat === 'All' ? items : items.filter(i => i.category === cat)
  return <div className="space-y-3">
    {cats && <div className="flex flex-wrap gap-1.5">{['All', ...cats].map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${cat === c ? 'bg-aub text-ice-50' : 'bg-beige text-aub hover:bg-beige-200'}`}>{c}</button>)}</div>}
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[9rem]">{shown.map((g, i) => <button key={g.src} onClick={() => setOpen(i)} aria-label={`Open ${g.caption}`} className={`group relative overflow-hidden rounded-2xl text-left ${i === 0 && cat === 'All' ? 'col-span-2 row-span-2 h-56 md:h-auto' : 'h-32 md:h-auto'}`}>
      <Photo src={g.src} alt={g.alt} className="h-full w-full transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-aub-900/70 via-transparent to-transparent" /><span className="absolute inset-x-3 bottom-2 truncate text-xs font-semibold text-white">{g.caption}</span></button>)}</div>
    {open !== null && <Lightbox items={shown} index={open} onClose={() => setOpen(null)} onNav={setOpen} />}</div>
}

export type Slide = { src: string; caption: string }
// Sample tour: a playable slideshow of illustrated scenes (play/pause, prev/next, progress, full-screen). Used when no real video is configured.
function SlideTour({ title, slides, className = '' }: { title: string; slides: Slide[]; className?: string }) {
  const [i, setI] = useState(0); const [play, setPlay] = useState(false); const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { if (!play) return; const t = setInterval(() => setI(x => (x + 1) % slides.length), 3500); return () => clearInterval(t) }, [play, slides.length])
  const fs = () => { const el: any = ref.current; if (!el) return; if (document.fullscreenElement) document.exitFullscreen?.(); else el.requestFullscreen?.() }
  const cur = slides[i] || slides[0]
  return <div ref={ref} className={`group relative aspect-video w-full overflow-hidden rounded-2xl bg-aub-900 ${className}`} aria-label={title}>
    <div key={i} className={`absolute inset-0 ${play ? 'kenburns' : ''}`}><Photo src={cur.src} alt={cur.caption} className="h-full w-full" /></div>
    <div className="absolute inset-0 bg-gradient-to-t from-aub-900/85 via-transparent to-aub-900/20" />
    {!play && <button aria-label="Play sample tour" onClick={() => setPlay(true)} className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-ice/90 text-aub shadow-float transition group-hover:scale-105"><Play size={24} className="ml-1" /></span></button>}
    <span className="absolute left-3 top-3 rounded-full bg-aub-900/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-gilt">Sample tour · illustrated</span>
    <div className="absolute inset-x-0 bottom-0 space-y-2 p-3 text-ice"><p className="font-display text-sm md:text-base">{cur.caption}</p>
      <div className="flex gap-1">{slides.map((_, k) => <button key={k} aria-label={`Scene ${k + 1}`} onClick={() => setI(k)} className={`h-1 flex-1 rounded-full ${k === i ? 'bg-mari' : 'bg-white/30'}`} />)}</div>
      <div className="flex items-center gap-2"><button aria-label={play ? 'Pause' : 'Play'} className="rounded-full bg-white/15 p-1.5 hover:bg-white/25" onClick={() => setPlay(!play)}>{play ? <Pause size={14} /> : <Play size={14} />}</button>
        <button aria-label="Previous scene" className="rounded-full bg-white/15 p-1.5 hover:bg-white/25" onClick={() => setI((i - 1 + slides.length) % slides.length)}><ChevronLeft size={14} /></button>
        <button aria-label="Next scene" className="rounded-full bg-white/15 p-1.5 hover:bg-white/25" onClick={() => setI((i + 1) % slides.length)}><ChevronRight size={14} /></button>
        <span className="text-xs text-white/70">{i + 1} / {slides.length}</span><button aria-label="Full screen" className="ml-auto rounded-full bg-white/15 p-1.5 hover:bg-white/25" onClick={fs}><Maximize size={14} /></button></div></div></div>
}
// Plays a real video (`src`), an https embed, or – when neither is configured – the sample slideshow tour.
export function VideoPlayer({ v, slides, className = '' }: { v: Pick<TourVideo, 'title' | 'src' | 'embed' | 'poster'>; slides?: Slide[]; className?: string }) {
  const [bad, setBad] = useState(false)
  if (v.embed && v.embed.startsWith('https://')) return <iframe src={v.embed} title={v.title} loading="lazy" allowFullScreen allow="fullscreen; picture-in-picture; encrypted-media" className={`aspect-video w-full rounded-2xl border-0 bg-aub-900 ${className}`} />
  if (v.src && !bad) return <video controls playsInline preload="metadata" poster={v.poster ? `/images/${v.poster}` : undefined} src={v.src} onError={() => setBad(true)} className={`aspect-video w-full rounded-2xl bg-aub-900 ${className}`} aria-label={v.title} />
  const list = slides && slides.length ? slides : [{ src: v.poster || 'colleges/sample/campus.jpg', caption: v.title }]
  return <SlideTour title={v.title} slides={list} className={className} />
}
