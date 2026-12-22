// Central media configuration. Add real, licensed files under /public and they appear automatically.
// Missing files show a neutral placeholder. Video: set `src` (e.g. '/videos/<id>/walkthrough.mp4') or `embed` (https URL) below.
import { colleges, College } from './db'
export const GALLERY_CATS = ['Campus', 'Academic Buildings', 'Classrooms', 'Laboratories', 'Library', 'Hostel', 'Sports', 'Cafeteria', 'Student Life'] as const
export const TOUR_CATS = ['Campus Walkthrough', 'Academic Buildings', 'Classrooms', 'Laboratories', 'Library', 'Hostel', 'Sports Facilities', 'Cafeteria', 'Student Life'] as const
export type GalleryItem = { src: string; alt: string; caption: string; category: string; credit?: string }
export type TourVideo = { id: string; title: string; desc: string; category: string; src?: string; embed?: string; poster?: string; credit?: string }
export type StudentVideo = { id: string; collegeId: string; title: string; category: string; student: string; course: string; date: string; src?: string }
export type CollegeMedia = { collegeId: string; name: string; cover: string; gallery: GalleryItem[]; videos: TourVideo[]; studentVideos: StudentVideo[] }
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')
// Optional overrides – fill in once you have licensed files: { 'lakeview-university:Campus Walkthrough': { src: '/videos/lakeview-university/walkthrough.mp4' } }
export const videoOverrides: Record<string, { src?: string; embed?: string; poster?: string; credit?: string }> = {}
const caption = (c: College): Record<string, string> => ({ Campus: `${c.name} – campus aerial view`, 'Academic Buildings': `Academic blocks, ${c.uni}`, Classrooms: c.classrooms, Laboratories: c.labs[0], Library: c.library.name, Hostel: c.hostel ? 'Residence blocks' : 'Partner residences near campus', Sports: c.sports[0], Cafeteria: c.cafeteria.split('.')[0], 'Student Life': c.events[0] })
const desc = (c: College): Record<string, string> => ({ 'Campus Walkthrough': `A walk through ${c.name}, ${c.city}.`, 'Academic Buildings': `Departments and lecture blocks at ${c.uni}.`, Classrooms: c.classrooms, Laboratories: `${c.labs.join(', ')}.`, Library: c.library.desc, Hostel: c.hostelInfo, 'Sports Facilities': `${c.sports.join(', ')}.`, Cafeteria: c.cafeteria, 'Student Life': `${c.events.join(', ')}.` })
export const media: Record<string, CollegeMedia> = Object.fromEntries(colleges.map(c => {
  const cap = caption(c); const d = desc(c)
  const gallery: GalleryItem[] = GALLERY_CATS.map(cat => ({ src: `colleges/${c.id}/${slug(cat)}.jpg`, alt: `${cap[cat]}`, caption: cap[cat], category: cat }))
  const videos: TourVideo[] = TOUR_CATS.map(cat => ({ id: `${c.id}:${cat}`, title: `${cat} – ${c.name}`, desc: d[cat], category: cat, poster: `colleges/${c.id}/${slug(cat === 'Campus Walkthrough' ? 'Campus' : cat === 'Sports Facilities' ? 'Sports' : cat)}.jpg`, ...(videoOverrides[`${c.id}:${cat}`] || {}) }))
  const studentVideos: StudentVideo[] = [['A Day in My College', 'Aarav M.', 0], ['Hostel Life', 'Kabir S.', 1], ['Lab Experience', 'Isha V.', 2]].map(([t, s, i]: any) => ({ id: `${c.id}:sv${i}`, collegeId: c.id, title: t, category: t, student: s, course: c.courses[i % c.courses.length].name, date: `2026-0${i + 6}-1${i + 2}` }))
  return [c.id, { collegeId: c.id, name: c.name, cover: `colleges/${c.id}/cover.jpg`, gallery, videos, studentVideos }]
}))
export const coverOf = (id: string) => media[id]?.cover || 'hero-campus.jpg'
// Reality Check: which official photo categories illustrate each topic
export const categoryMedia: Record<string, string[]> = { 'Placements': [], 'Hostel Facilities': ['Hostel'], 'Infrastructure': ['Laboratories', 'Library', 'Classrooms'], 'Faculty and Teaching': ['Classrooms', 'Academic Buildings'], 'Internships': [], 'Campus Life': ['Student Life', 'Campus'], 'Student Activities': ['Student Life', 'Sports'] }
