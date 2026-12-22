import { Link } from 'react-router-dom'
const T: Record<string, [string, string]> = {
  community: ['Student Community – Coming Soon', 'Future: course-wise communities, college discussions, campus updates, events, networking and academic discussions.'],
  about: ['About COLLEXA', 'COLLEXA helps students Discover, Experience and Decide with transparent, student-centred college information.'],
  contact: ['Contact', 'Contact form coming soon.'],
  privacy: ['Privacy Policy', 'Prototype placeholder. Data is stored in your browser only.'],
  notfound: ['Page not found', 'This page does not exist.'],
  terms: ['Terms and Conditions', 'Information on COLLEXA is illustrative during the prototype and is not an admission guarantee.'],
}
export function Static({ page }: { page: string }) {
  const t = T[page] || ['Page not found', 'This page does not exist.']
  return <div className="card text-center py-16 space-y-3"><h1 className="h2">{t[0]}</h1><p className="text-slate-600">{t[1]}</p><Link to="/" className="btn-p">Back to Home</Link></div>
}
