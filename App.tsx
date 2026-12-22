import { Routes, Route } from 'react-router-dom'
import { Layout, Protected } from './components/ui'
import PublicLayout, { PublicOnly } from './components/PublicLayout'
import Home from './pages/Home'
import { Login, Signup, Setup } from './pages/Auth'
import { Dashboard, RoleDash, Profile } from './pages/Dashboards'
import { Colleges, CollegeProfile } from './pages/Colleges'
import { Recommend, Compare, Cost, Ask } from './pages/Tools'
import { Seniors, SeniorProfile, Messages, Sessions } from './pages/Seniors'
import { Tours, Reality } from './pages/Explore'
import { Scholarships, ScholarshipDetail } from './pages/Scholarships'
import Shortlist from './pages/Shortlist'
import Admin from './pages/Admin'
import { Static } from './pages/Static'
export default function App() {
  return <Routes>
    {/* PUBLIC: landing, auth, legal only */}
    <Route element={<PublicLayout />}>
      <Route path="/" element={<PublicOnly><Home /></PublicOnly>} />
      <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/privacy" element={<Static page="privacy" />} /><Route path="/terms" element={<Static page="terms" />} />
      <Route path="*" element={<Static page="notfound" />} />
    </Route>
    {/* PROTECTED: every internal module requires a signed-in user; unauthenticated → /login */}
    <Route element={<Protected><Layout /></Protected>}>
      <Route path="/setup" element={<Setup />} />
      <Route path="/colleges" element={<Colleges />} /><Route path="/colleges/:id" element={<CollegeProfile />} />
      <Route path="/recommendations" element={<Recommend />} /><Route path="/compare" element={<Compare />} /><Route path="/cost" element={<Cost />} /><Route path="/ask" element={<Ask />} />
      <Route path="/tours" element={<Tours />} /><Route path="/reality-check" element={<Reality />} />
      <Route path="/seniors" element={<Seniors />} /><Route path="/seniors/:id" element={<SeniorProfile />} />
      <Route path="/messages" element={<Messages />} /><Route path="/sessions" element={<Sessions />} />
      <Route path="/scholarships" element={<Scholarships />} /><Route path="/scholarships/:id" element={<ScholarshipDetail />} />
      <Route path="/shortlist" element={<Shortlist />} /><Route path="/profile" element={<Profile />} /><Route path="/community" element={<Static page="community" />} />
      <Route path="/dashboard" element={<Protected roles={['student']}><Dashboard /></Protected>} />
      <Route path="/current" element={<Protected roles={['current']}><RoleDash kind="current" /></Protected>} />
      <Route path="/alumni" element={<Protected roles={['alumni']}><RoleDash kind="alumni" /></Protected>} />
      <Route path="/admin" element={<Protected roles={['admin']}><Admin /></Protected>} />
    </Route>
  </Routes>
}
