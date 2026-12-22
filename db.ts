// Central COLLEXA database. Institutions, students and scholarships here are fictional (illustrative prototype content).
// Every page (discovery, profiles, recommendations, compare, tours, reality check, cost, shortlist) reads from this one file.
export const YEAR = '2025-26'
export type Course = { name: string; degree: string; dur: number; spec: string; elig: string; exam: string; fee: number; cutoff: number }
export type College = {
  id: string; name: string; city: string; state: string; type: string; uni: string; est: number; focus: string; overview: string; grad: string
  hostel: boolean; hostelFee: number; messFee: number; other: number; courses: Course[]
  placement: { avg: string; median: string; highest: string; rate: string; recruiters: string[]; internships: string }
  admission: string[]; classrooms: string; faculty: string; labs: string[]; library: { name: string; desc: string }; hostelInfo: string
  sports: string[]; cafeteria: string; transport: string; medical: string; events: string[]; clubs: string[]; facilities: string[]; deadline: string | null
}
const c = (name: string, degree: string, dur: number, spec: string, fee: number, cutoff: number, exam = 'Institute Entrance Test'): Course => ({ name, degree, dur, spec, fee, cutoff, exam, elig: degree === 'MBA' ? "Bachelor's degree with 50%+ and a valid management entrance score" : degree === 'BBA' ? 'Class 12 (any stream) with 55%+' : degree === 'BSc' ? 'Class 12 with 55%+ in relevant subjects' : 'Class 12 with Physics and Mathematics, 60%+' })
export const colleges: College[] = [
  { id: 'northbridge-institute-of-technology', name: 'Northbridge Institute of Technology', city: 'Pune', state: 'Maharashtra', type: 'Private', uni: 'Northbridge University', est: 1998, focus: 'Engineering and technology',
    overview: 'Northbridge Institute of Technology is a project-driven engineering institute on a green 60-acre campus in Pune. Its programmes combine a strong fundamentals-first curriculum with industry studios, hackathons and a compulsory capstone year.',
    grad: 'from-aub to-sage', hostel: true, hostelFee: 90000, messFee: 48000, other: 20000,
    courses: [c('BTech CSE', 'BTech', 4, 'Computer Science', 185000, 82), c('BTech ECE', 'BTech', 4, 'Electronics and Communication', 165000, 74), c('BTech Mechanical', 'BTech', 4, 'Mechanical Engineering', 150000, 68)],
    placement: { avg: '₹6.2 LPA', median: '₹5.4 LPA', highest: '₹18 LPA', rate: '86% of eligible students placed in the last cycle', recruiters: ['Infosys', 'Capgemini', 'Bosch', 'Persistent Systems'], internships: 'Six-month industry internship in the seventh semester, supported by the placement cell.' },
    admission: ['Class 12 with Physics, Chemistry and Mathematics (60% aggregate)', 'Valid score in the Institute Entrance Test or an accepted national engineering exam', 'Online application, document verification and counselling round', 'Reserved-category seats as per state norms'],
    classrooms: 'Air-conditioned smart classrooms with projector and recording setup.', faculty: '120+ faculty; 70% hold a PhD, with industry-practice professors for electives.',
    labs: ['Robotics and Automation Lab', 'Embedded Systems Lab', 'AI and Data Lab'], library: { name: 'Central Library', desc: 'Open 8 am – 11 pm in exam weeks; 60,000 volumes and journal access.' },
    hostelInfo: 'Separate boys’ and girls’ hostels with Wi-Fi, laundry and 24×7 warden support; triple and double occupancy rooms.', sports: ['Cricket ground', 'Basketball court', 'Indoor games hall'], cafeteria: 'Two food courts and a hostel mess with vegetarian and non-vegetarian menus.', transport: 'College buses from major Pune routes; metro connection 3 km away.', medical: 'On-campus clinic with visiting doctor and tie-up with a nearby hospital.',
    events: ['Technovate (annual tech fest)', 'Sargam cultural night', 'Inter-college hackathon'], clubs: ['Coding Club', 'Robotics Club', 'Music Society', 'Photography Circle'], facilities: ['Central library', 'Robotics lab', 'Innovation centre'], deadline: '2026-12-15' },
  { id: 'lakeview-university', name: 'Lakeview University', city: 'Bengaluru', state: 'Karnataka', type: 'Private', uni: 'Lakeview University', est: 2005, focus: 'Multidisciplinary: technology, sciences and management',
    overview: 'Lakeview University is a multidisciplinary university beside a lake on the edge of Bengaluru. Technology, statistics and management schools share common electives, so students can build a profile across fields.',
    grad: 'from-mari to-sage', hostel: true, hostelFee: 110000, messFee: 54000, other: 25000,
    courses: [c('BTech CSE', 'BTech', 4, 'Computer Science', 240000, 88), c('BSc Statistics', 'BSc', 3, 'Statistics and Data Science', 95000, 65), c('MBA', 'MBA', 2, 'Marketing and Analytics', 320000, 70, 'Management Aptitude Test')],
    placement: { avg: '₹7.4 LPA', median: '₹6.1 LPA', highest: '₹24 LPA', rate: '82% of eligible students placed in the last cycle', recruiters: ['Wipro', 'Deloitte', 'Accenture', 'Mu Sigma'], internships: 'Summer internships facilitated for BTech and MBA; research internships for BSc Statistics.' },
    admission: ['BTech: Class 12 with PCM (60%) and Lakeview Admission Test score', 'BSc Statistics: Class 12 with Mathematics (55%)', 'MBA: Bachelor’s degree (50%) and a valid management entrance score, followed by a personal interview', 'Applications close on the date listed in the admissions calendar'],
    classrooms: 'Tiered smart classrooms and seminar halls with lake-facing study lounges.', faculty: '150+ faculty across three schools; visiting professors from industry for analytics electives.',
    labs: ['Data Science Lab', 'Computing Lab', 'Business Analytics Studio'], library: { name: 'Lakeside Library', desc: 'Four-floor library with silent floors, group rooms and digital database access.' },
    hostelInfo: 'Co-living blocks with study lounges, gym and Wi-Fi; mess plans for vegetarian, non-vegetarian and Jain diets.', sports: ['Football field', 'Swimming pool', 'Tennis courts'], cafeteria: 'Central cafeteria, a coffee kiosk by the lake and a late-night snack counter.', transport: 'Shuttles to the nearest metro station every 20 minutes.', medical: '24×7 health centre with an ambulance on campus.',
    events: ['Lakefest (annual cultural festival)', 'Data Day symposium', 'Entrepreneurship summit'], clubs: ['Debate Society', 'Photography Club', 'Data Science Club'], facilities: ['Smart classrooms', 'Data lab', 'Sports complex'], deadline: '2027-01-10' },
  { id: 'riverside-business-school', name: 'Riverside Business School', city: 'Delhi', state: 'Delhi', type: 'Private', uni: 'Riverside University', est: 2001, focus: 'Management and finance',
    overview: 'Riverside Business School is a city-centre management school known for case-based teaching, a finance trading lab and a strong alumni mentoring network.',
    grad: 'from-aub-700 to-sage', hostel: false, hostelFee: 0, messFee: 0, other: 15000,
    courses: [c('BBA', 'BBA', 3, 'Finance', 150000, 72), c('MBA', 'MBA', 2, 'Finance and Strategy', 450000, 78, 'Management Aptitude Test')],
    placement: { avg: '₹9.0 LPA', median: '₹8.1 LPA', highest: '₹28 LPA', rate: '91% of MBA students placed in the last cycle', recruiters: ['HDFC Bank', 'KPMG', 'EY', 'Axis Capital'], internships: 'Compulsory eight-week summer internship after the first MBA year.' },
    admission: ['BBA: Class 12 (any stream) with 55% and a written aptitude test', 'MBA: Bachelor’s degree (50%) with a valid management entrance score', 'Group discussion and personal interview for shortlisted candidates', 'No on-campus hostel – the admissions office shares a list of partner residences'],
    classrooms: 'Case-study rooms with U-shaped seating and live market boards.', faculty: '60 full-time faculty with a mix of academic and corporate backgrounds.',
    labs: ['Trading and Finance Lab', 'Consumer Insights Lab'], library: { name: 'Riverside Resource Centre', desc: 'Business databases, case collections and quiet study pods.' },
    hostelInfo: 'No on-campus hostel. The school maintains a list of partner PGs and residences within 3 km, with help for outstation students.', sports: ['Indoor courts', 'Fitness studio'], cafeteria: 'One food court with a healthy-menu counter.', transport: 'Two minutes from a metro station; limited parking.', medical: 'First-aid room and tie-up with a nearby clinic.',
    events: ['Riverside Business Summit', 'Case Clash competition', 'Alumni Connect evening'], clubs: ['Finance Club', 'Entrepreneurship Cell', 'Marketing Society'], facilities: ['Case-study rooms', 'Trading lab'], deadline: null },
  { id: 'summit-science-college', name: 'Summit Science College', city: 'Lucknow', state: 'Uttar Pradesh', type: 'Government', uni: 'State University of Lucknow', est: 1962, focus: 'Pure and applied sciences',
    overview: 'Summit Science College is a government college with a heritage campus in Lucknow. It is known for affordable science education, a rich library and a strong tradition of research mentoring.',
    grad: 'from-sage to-aub-700', hostel: true, hostelFee: 24000, messFee: 36000, other: 6000,
    courses: [c('BSc Statistics', 'BSc', 3, 'Statistics', 18000, 58, 'State Entrance Test'), c('BSc Mathematics', 'BSc', 3, 'Mathematics', 16000, 55, 'State Entrance Test')],
    placement: { avg: '₹4.0 LPA', median: '₹3.6 LPA', highest: '₹9 LPA', rate: '64% of final-year students placed or admitted to higher studies', recruiters: ['TCS iON', 'Bank of Baroda (analytics)', 'Genpact'], internships: 'Optional summer research internships with partner institutes.' },
    admission: ['Class 12 with Mathematics (55%)', 'State Entrance Test score; counselling by the state university', 'Reservation as per state government policy', 'Fees and last date are published by the university each year'],
    classrooms: 'Traditional lecture halls with modern projectors in the newer block.', faculty: '45 faculty; most hold a PhD and guide undergraduate projects.',
    labs: ['Statistics Computing Lab', 'Physics and Mathematics Labs'], library: { name: 'Heritage Library', desc: 'One of the city’s oldest college libraries, with a large reference and journal collection.' },
    hostelInfo: 'Government-run hostels with shared rooms, a common mess and a reading room; limited seats allotted on merit.', sports: ['Athletics track', 'Cricket ground', 'Badminton hall'], cafeteria: 'Canteen with affordable meals and a tea garden.', transport: 'City bus route and shared autos to the main road.', medical: 'Dispensary with a visiting doctor on weekdays.',
    events: ['Founders’ Day', 'Science Exhibition', 'Annual Sports Meet'], clubs: ['Science Society', 'NSS Unit', 'Literary Club'], facilities: ['Science labs', 'Heritage library'], deadline: '2026-11-30' },
  { id: 'harbor-state-university', name: 'Harbor State University', city: 'Chennai', state: 'Tamil Nadu', type: 'Government', uni: 'Harbor State University', est: 1985, focus: 'Engineering and applied sciences',
    overview: 'Harbor State University is a state-run engineering university near the Chennai coast, offering affordable, lab-intensive programmes with strong core-industry ties.',
    grad: 'from-mari to-aub-700', hostel: true, hostelFee: 30000, messFee: 40000, other: 8000,
    courses: [c('BTech ECE', 'BTech', 4, 'Electronics and Communication', 60000, 78, 'State Engineering Entrance'), c('BTech CSE', 'BTech', 4, 'Computer Science', 65000, 84, 'State Engineering Entrance'), c('BTech Mechanical', 'BTech', 4, 'Mechanical Engineering', 58000, 66, 'State Engineering Entrance')],
    placement: { avg: '₹5.1 LPA', median: '₹4.5 LPA', highest: '₹14 LPA', rate: '78% of eligible students placed in the last cycle', recruiters: ['Larsen & Toubro', 'Ashok Leyland', 'Zoho', 'Cognizant'], internships: 'Mandatory four-week industrial training after the sixth semester.' },
    admission: ['Class 12 with PCM (60%)', 'State Engineering Entrance score; counselling through the state admissions committee', 'Document verification at the university help desk', 'Reserved seats as per state rules'],
    classrooms: 'Large lecture halls plus smaller tutorial rooms for each department.', faculty: '180 faculty; strong core-engineering departments with active consultancy work.',
    labs: ['VLSI and Embedded Lab', 'Thermal Engineering Lab', 'Computer Networks Lab'], library: { name: 'Harbor Central Library', desc: 'Engineering collection, e-journals and a 24-hour reading room during exams.' },
    hostelInfo: 'Separate hostels for men and women with a mess, Wi-Fi in common areas and a warden on each block.', sports: ['Football stadium', 'Volleyball courts', 'Gym'], cafeteria: 'Main canteen and department snack counters.', transport: 'University buses on city routes; suburban rail station nearby.', medical: 'Campus hospital with basic emergency care.',
    events: ['Harbor Techfest', 'Pongal cultural celebration', 'Inter-department sports league'], clubs: ['Cultural Club', 'Sports Council', 'Electronics Society'], facilities: ['Workshop', 'Language lab', 'Stadium'], deadline: '2027-02-01' },
]
export const getCollege = (id?: string) => colleges.find(x => x.id === id)
export const allCourseNames = Array.from(new Set(colleges.flatMap(x => x.courses.map(y => y.name))))
export const states = Array.from(new Set(colleges.map(x => x.state)))

export type Senior = { id: string; name: string; collegeId: string; course: string; year: string; status: 'Current Student' | 'Alumni'; bio: string; areas: string[]; slots: string[] }
const sl = ['Sat 10:00', 'Sat 16:00', 'Sun 11:00']
export const seniors: Senior[] = [
  { id: 's1', name: 'Aarav Mehta', collegeId: 'northbridge-institute-of-technology', course: 'BTech CSE', year: '3rd year', status: 'Current Student', bio: 'Happy to talk about coursework, hackathons and clubs.', areas: ['Academics', 'Clubs'], slots: sl },
  { id: 's2', name: 'Meera Nair', collegeId: 'northbridge-institute-of-technology', course: 'BTech ECE', year: 'Alumni 2024', status: 'Alumni', bio: 'Recent graduate who can share her job-search journey.', areas: ['Placements'], slots: sl },
  { id: 's3', name: 'Kabir Sharma', collegeId: 'lakeview-university', course: 'BTech CSE', year: '2nd year', status: 'Current Student', bio: 'Ask me about hostel life and the lakeside campus.', areas: ['Hostel', 'Campus'], slots: sl },
  { id: 's4', name: 'Isha Verma', collegeId: 'lakeview-university', course: 'BSc Statistics', year: '3rd year', status: 'Current Student', bio: 'Statistics enthusiast and data club member.', areas: ['Academics', 'Research'], slots: sl },
  { id: 's5', name: 'Rohan Kapoor', collegeId: 'riverside-business-school', course: 'MBA', year: '2nd year', status: 'Current Student', bio: 'Finance specialisation; can talk about internships.', areas: ['Internships'], slots: sl },
  { id: 's6', name: 'Sana Qureshi', collegeId: 'summit-science-college', course: 'BSc Statistics', year: 'Alumni 2023', status: 'Alumni', bio: 'Now working in analytics; happy to guide on careers.', areas: ['Careers'], slots: sl },
  { id: 's7', name: 'Dev Iyer', collegeId: 'harbor-state-university', course: 'BTech CSE', year: '4th year', status: 'Current Student', bio: 'Ask about labs, projects and campus recruitment.', areas: ['Labs', 'Projects'], slots: sl },
  { id: 's8', name: 'Tara Bansal', collegeId: 'riverside-business-school', course: 'BBA', year: '3rd year', status: 'Current Student', bio: 'Active in the Entrepreneurship Cell.', areas: ['Campus life'], slots: sl },
  { id: 's9', name: 'Neha Joshi', collegeId: 'summit-science-college', course: 'BSc Mathematics', year: '2nd year', status: 'Current Student', bio: 'Loves the heritage library; ask about studying here.', areas: ['Academics', 'Hostel'], slots: sl },
  { id: 's10', name: 'Arjun Pillai', collegeId: 'harbor-state-university', course: 'BTech ECE', year: 'Alumni 2025', status: 'Alumni', bio: 'Core-industry job; can explain the placement process.', areas: ['Placements'], slots: sl },
]
export const categories = ['Placements', 'Hostel Facilities', 'Infrastructure', 'Faculty and Teaching', 'Internships', 'Campus Life', 'Student Activities']
export const claimFor = (col: College, cat: string) => {
  const p = col.placement
  const text: Record<string, string> = {
    'Placements': `${p.rate}. Average package ${p.avg}, median ${p.median}, highest ${p.highest}.`,
    'Hostel Facilities': col.hostelInfo,
    'Infrastructure': `${col.classrooms} Laboratories include ${col.labs.join(', ')}. ${col.library.name}: ${col.library.desc}`,
    'Faculty and Teaching': col.faculty,
    'Internships': p.internships,
    'Campus Life': `Annual events include ${col.events.join(', ')}.`,
    'Student Activities': `Clubs: ${col.clubs.join(', ')}. Sports: ${col.sports.join(', ')}.`,
  }
  return { text: text[cat], source: `${col.name} prospectus and placement report, ${YEAR}` }
}
export type Review = { id: string; collegeId: string; category: string; name: string; course: string; year: string; date: string; text: string; photo?: { src: string; caption: string } }
const pool = ['Ananya R.', 'Vikram S.', 'Priya D.', 'Harsh T.', 'Fatima K.', 'Siddharth M.', 'Lakshmi N.', 'Rahul B.', 'Zoya A.', 'Karthik V.']
const yrs = ['1st year', '2nd year', '3rd year', '4th year']
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')
const tpl = (col: College, cat: string, k: number): string => {
  const p = col.placement; const r = p.recruiters
  const A: Record<string, string[]> = {
    'Placements': [`The placement cell runs mock interviews from third year, and ${r[0]} and ${r[1]} visit every season. Offers vary by branch, so start preparing early.`, `Placement support is solid, but the best packages go to students who also build projects outside class. ${r[2] || r[0]} was active last season.`],
    'Hostel Facilities': col.hostel ? [`Rooms are clean and the mess is decent. ${col.hostelInfo.split(';')[0].split('.')[0]}. Weekend food gets repetitive.`, `Wi-Fi in rooms can be slow in the evenings, but wardens are responsive and the common areas are great for group study.`] : [`There is no hostel on campus, so I rent a PG nearby. The admissions office shared a verified list, which helped a lot.`, `Commuting is easy because of the metro, but outstation students should budget carefully for rent.`],
    'Infrastructure': [`The ${col.labs[0]} is well maintained and there is enough equipment for practicals. ${col.library.name} stays busy in exam weeks.`, `Classrooms are comfortable. ${col.labs[col.labs.length - 1]} slots fill up fast near submissions, so plan ahead.`],
    'Faculty and Teaching': [`Most professors are approachable and give feedback on projects. Some electives feel rushed near the end of the semester.`, `The teaching mixes theory and practice well. Doubt-clearing sessions are available if you ask.`],
    'Internships': [`Internship support begins in the second year. ${p.internships}`, `Finding an internship needed some effort on my side, but the faculty and seniors were generous with referrals.`],
    'Campus Life': [`${col.events[0]} is the highlight of the year, and ${col.clubs[0]} organises something almost every month.`, `Campus feels lively without being overwhelming. Travel: ${col.transport.split(';')[0]}`],
    'Student Activities': [`Joining the ${col.clubs[1] || col.clubs[0]} gave me real project experience. ${col.sports[0]} teams welcome beginners.`, `There is a good range of activities, though the ${col.clubs[col.clubs.length - 1]} could use more funding.`],
  }
  return A[cat][k]
}
const photoCats: Record<string, string> = { 'Hostel Facilities': 'Hostel', 'Infrastructure': 'Laboratories', 'Campus Life': 'Student Life' }
export const reviews: Review[] = colleges.flatMap((col, ci) => categories.flatMap((cat, ki) => [0, 1].map(k => {
  const course = col.courses[(ki + k) % col.courses.length]; const dur = course.dur
  const yr = yrs[(ki + k + ci) % Math.min(yrs.length, dur)]
  const r: Review = { id: `${col.id}-${slug(cat)}-${k}`, collegeId: col.id, category: cat, name: pool[(ci * 3 + ki + k * 4) % pool.length], course: course.name, year: yr, date: `2026-0${((ki + k) % 6) + 3}-${10 + ((ci + ki) % 15)}`, text: tpl(col, cat, k) }
  if (k === 0 && photoCats[cat]) r.photo = { src: `students/${col.id}-${slug(cat)}.jpg`, caption: `${photoCats[cat]} – shared by ${r.name}` }
  return r
})))
export const reviewsFor = (col: College, cat: string) => reviews.filter(r => r.collegeId === col.id && (!cat || r.category === cat))
export type Scholarship = { id: string; name: string; provider: string; type: string; amount: string; deadline: string; courses: string[]; states: string[]; maxIncome: number; docs: string[]; elig: string; collegeId?: string }
export const scholarships: Scholarship[] = [
  { id: 'sc1', name: 'National Merit Scholarship', provider: 'Ministry of Education (illustrative)', type: 'Government', amount: '₹50,000/yr', deadline: '2026-12-31', courses: ['All'], states: ['All'], maxIncome: 800000, docs: ['Marksheet', 'Income certificate'], elig: 'Class 12 score 85%+' },
  { id: 'sc2', name: 'State Need-Based Aid', provider: 'State Higher Education Board', type: 'State-Specific', amount: '₹30,000/yr', deadline: '2027-01-20', courses: ['All'], states: ['Uttar Pradesh', 'Maharashtra'], maxIncome: 300000, docs: ['Domicile', 'Income certificate'], elig: 'Resident of the state; family income under ₹3 LPA' },
  { id: 'sc3', name: 'Women in Technology Grant', provider: 'Horizon Education Foundation', type: 'Private', amount: '₹75,000/yr', deadline: '2026-10-01', courses: ['BTech CSE', 'BTech ECE'], states: ['All'], maxIncome: 1000000, docs: ['Marksheet', 'Statement of purpose'], elig: 'Female BTech applicants' },
  { id: 'sc4', name: 'Northbridge Merit Award', provider: 'Northbridge Institute of Technology', type: 'University', amount: '25% tuition waiver', deadline: '2026-12-10', courses: ['BTech CSE', 'BTech ECE', 'BTech Mechanical'], states: ['All'], maxIncome: 2000000, docs: ['Entrance scorecard'], elig: 'Top entrance scorers', collegeId: 'northbridge-institute-of-technology' },
  { id: 'sc5', name: 'Lakeview Excellence Scholarship', provider: 'Lakeview University', type: 'University', amount: '₹60,000/yr', deadline: '2027-01-05', courses: ['BTech CSE', 'BSc Statistics', 'MBA'], states: ['All'], maxIncome: 1500000, docs: ['Marksheet', 'Entrance scorecard'], elig: 'Merit in Lakeview Admission Test', collegeId: 'lakeview-university' },
  { id: 'sc6', name: 'Riverside Business Leaders Scholarship', provider: 'Riverside Business School', type: 'University', amount: '₹1,00,000 one-time', deadline: '2026-12-20', courses: ['BBA', 'MBA'], states: ['All'], maxIncome: 2500000, docs: ['Marksheet', 'Interview score'], elig: 'Outstanding interview and leadership profile', collegeId: 'riverside-business-school' },
  { id: 'sc7', name: 'Summit Merit-cum-Means Aid', provider: 'Summit Science College', type: 'University', amount: '₹12,000/yr', deadline: '2026-12-05', courses: ['BSc Statistics', 'BSc Mathematics'], states: ['All'], maxIncome: 400000, docs: ['Marksheet', 'Income certificate'], elig: 'Merit and family income criteria', collegeId: 'summit-science-college' },
]
