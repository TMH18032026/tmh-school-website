import { images } from '../config/images'
import { site } from '../config/siteConfig'
import { asset } from '../config/asset'

// All page content lives here. Edit text, numbers and lists in one place.
// `icon` names come from src/components/Icon.jsx.

export const STATS = [
  { end: 500, suffix: '+', label: 'Students' },
  { end: 25, suffix: '+', label: 'Teachers & staff' },
  { end: 15, suffix: '+', label: 'Classrooms & labs' },
  { end: 100, suffix: '%', label: 'Focus on every child' },
]

export const FEATURES = [
  { icon: 'book', title: 'Strong academics', text: 'A well-planned curriculum with regular assessments, so every child builds a solid base in each subject.' },
  { icon: 'users', title: 'Caring teachers', text: 'Experienced teachers who know their students by name and guide them with patience.' },
  { icon: 'shield', title: 'Safe campus', text: 'A secure, supervised environment where children and parents feel at ease.' },
  { icon: 'monitor', title: 'Smart learning', text: 'Digital tools and activity-based lessons that make difficult topics easy to understand.' },
  { icon: 'activity', title: 'Sports & activities', text: 'Games, art, music and competitions that build teamwork, discipline and confidence.' },
  { icon: 'heart', title: 'Values first', text: 'Respect, honesty and discipline are part of daily school life, not just the syllabus.' },
]

export const STAGES = [
  { name: 'Pre-Primary', range: 'Play Group – UKG', text: 'Learning through play, stories, rhymes and creative activity.' },
  { name: 'Primary', range: 'Class I – V', text: 'Reading, writing and numeracy with curiosity and hands-on work.' },
  { name: 'Middle', range: 'Class VI – VIII', text: 'Deeper subject knowledge, projects and critical thinking.' },
  { name: 'Secondary', range: 'Class IX – X', text: 'Focused board preparation with mentoring and career guidance.' },
]

export const FACILITIES = [
  { icon: 'monitor', name: 'Smart classrooms' },
  { icon: 'flask', name: 'Science & computer labs' },
  { icon: 'book', name: 'Library' },
  { icon: 'activity', name: 'Playground & sports' },
  { icon: 'shield', name: 'CCTV-secured campus' },
  { icon: 'heart', name: 'First aid & care' },
]

const GALLERY_BASE = [
  { label: 'School entrance', tone: 'from-blue-800 to-blue-950' },
  { label: 'School building', tone: 'from-amber-400 to-amber-600' },
  { label: 'Classroom', tone: 'from-sky-600 to-blue-800' },
  { label: 'Interactive teaching', tone: 'from-emerald-500 to-emerald-800' },
  { label: 'Learning together', tone: 'from-rose-400 to-rose-700' },
  { label: 'Learning for life', tone: 'from-violet-500 to-violet-800' },
]

// Leadership and teachers: replace the names and details with the real ones
export const FACULTY = [
  { name: site.principalName, role: 'Principal', detail: 'Add qualification and years of experience' },
  { name: 'Vice Principal Name', role: 'Vice Principal', detail: 'Add qualification and years of experience' },
  { name: 'Coordinator Name', role: 'Pre-Primary Coordinator', detail: 'Add qualification and years of experience' },
  { name: 'Coordinator Name', role: 'Primary Coordinator', detail: 'Add qualification and years of experience' },
  { name: 'Coordinator Name', role: 'Middle School Coordinator', detail: 'Add qualification and years of experience' },
  { name: 'Coordinator Name', role: 'Secondary Coordinator', detail: 'Add qualification and years of experience' },
]

export const FACILITY_DETAILS = [
  { icon: 'monitor', name: 'Smart classrooms', text: 'Bright, well-ventilated classrooms with digital teaching aids that make lessons clear and interesting.' },
  { icon: 'flask', name: 'Science & computer labs', text: 'Hands-on practical work in science and computers, so students learn by doing.' },
  { icon: 'book', name: 'Library', text: 'A quiet reading space with story books, reference books and magazines for every age group.' },
  { icon: 'activity', name: 'Playground & sports', text: 'Open play areas and regular sports periods for fitness, teamwork and fun.' },
  { icon: 'shield', name: 'Safe campus', text: 'CCTV monitoring and supervised entry and exit, so parents can be at ease.' },
  { icon: 'heart', name: 'First aid & care', text: 'Basic medical help and trained staff to look after children when they need it.' },
]

// Gallery page: real photos only. To add more, put the file in public/ and add a line here.
const P = (src, label, category, pos = '') => ({ src: asset(src), label, category, pos, tone: 'from-blue-800 to-blue-950' })
export const GALLERY_ITEMS = [
  P('/school/school-1.jpg', 'School entrance', 'School Campus'),
  P('/school/school-2.jpg', 'Campus lane', 'School Campus'),
  P('/school/school-3.jpg', 'School building', 'School Campus'),
  P('/school/class-1.jpg', 'Lesson in progress', 'Classroom Activities'),
  P('/school/class-2.jpg', 'Learning together', 'Classroom Activities'),
  P('/school/class-3.jpg', 'Interactive teaching', 'Classroom Activities'),
  P('/school/class-4.jpg', 'Focused students', 'Classroom Activities'),
  P('/school/class-5.jpg', 'Learning for life', 'Classroom Activities'),
  P('/gallery/inauguration-ribbon.jpg', 'Ribbon cutting at the school gate', 'Inauguration Ceremony'),
  P('/gallery/inauguration-lamp.jpg', 'Lighting the lamp', 'Inauguration Ceremony'),
  P('/gallery/inauguration-speech.jpg', 'Address at the inauguration', 'Inauguration Ceremony'),
  P('/gallery/inauguration-stage.jpg', 'The inauguration stage', 'Inauguration Ceremony'),
  P('/gallery/inauguration-audience.jpg', 'Parents and students at the ceremony', 'Inauguration Ceremony'),
  P('/gallery/independence-day-1.jpg', 'Independence Day celebration', 'Independence Day'),
  P('/gallery/independence-day-2.jpg', 'Our team at the Independence Day stage', 'Independence Day'),
  P('/gallery/independence-day-3.jpg', 'Celebrating Independence Day', 'Independence Day'),
  P('/gallery/independence-day-4.jpg', 'Guests on stage, Independence Day', 'Independence Day'),
  P('/gallery/morning-prayer-1.jpg', 'Morning prayer', 'Morning Prayer'),
  P('/gallery/morning-prayer-2.jpg', 'Prayer with teachers and students', 'Morning Prayer'),
  P('/gallery/certificate-1.jpg', 'Student leadership certificate 1', 'Certificates'),
  P('/gallery/certificate-2.jpg', 'Student leadership certificate 2', 'Certificates'),
  P('/gallery/certificate-3.jpg', 'Student leadership certificate 3', 'Certificates'),
  P('/gallery/certificate-4.jpg', 'Student leadership certificate 4', 'Certificates'),
  P('/team/digvijay-kumar.jpg', 'Digvijay Kumar, Managing Director', 'Our Leadership', 'object-top'),
  P('/team/shubham-kumar.jpg', 'Shubham Kumar, Managing Director', 'Our Leadership', 'object-top'),
  P('/team/surya-shekhar-mishra.jpg', 'Mr. Surya Shekhar Mishra, Academic Director', 'Our Leadership', 'object-top'),
  P('/team/rajkaran-singh.jpg', 'Mr. Rajkaran Singh, Principal', 'Our Leadership', 'object-top'),
  P('/team/reetesh-kumar.jpg', 'Mr. Reetesh Kumar, Secretary', 'Our Leadership', 'object-top'),
  P('/team/saurabh-kumar.jpg', 'Saurabh Kumar, School Manager', 'Our Leadership', 'object-top'),
  P('/team/pappu-sah.jpg', 'Mr. Pappu Sah, Upper Division Clerk', 'Our Leadership', 'object-top'),
  P('/school/admission-flyer.jpg', 'Admissions open', 'Admissions', 'object-top'),
]
// Home page "Life at our school" photos come from src/config/images.js
export const GALLERY = GALLERY_BASE.map((g, i) => ({ ...g, src: images.galleryHome[i] }))

// General information shown on the Public Disclosure page. Replace "—" with the real details.
export const SCHOOL_INFO = [
  { label: 'Affiliation number', value: '—' },
  { label: 'School code', value: '—' },
  { label: 'Name of principal', value: '—' },
  { label: 'Year of establishment', value: '—' },
  { label: 'Medium of instruction', value: '—' },
  { label: 'Total number of teachers', value: '—' },
]

// Documents for the Public Disclosure page. Put the PDF files in public/documents/ with these file names.
export const DOCUMENTS = [
  { title: 'Affiliation / recognition certificate', file: 'affiliation-certificate.pdf' },
  { title: 'Society / trust registration certificate', file: 'registration-certificate.pdf' },
  { title: 'Fee structure', file: 'fee-structure.pdf' },
  { title: 'Academic calendar', file: 'academic-calendar.pdf' },
  { title: 'List of teachers and qualifications', file: 'teachers-list.pdf' },
  { title: 'Fire safety certificate', file: 'fire-safety-certificate.pdf' },
  { title: 'Water and sanitation certificate', file: 'water-sanitation-certificate.pdf' },
  { title: 'Building safety certificate', file: 'building-safety-certificate.pdf' },
]

// Download Centre. Put each PDF in public/documents/ with the file name given here.
// Items with `to` open a printable page on the website instead of a PDF.
export const DOWNLOAD_GROUPS = [
  {
    title: 'Forms',
    text: 'Print, fill in and submit at the school office.',
    items: [
      { title: 'Admission form', to: '/admissions/form' },
      { title: 'Hostel admission form', to: '/hostel/form' },
      { title: 'Transfer Certificate (TC) form', to: '/admissions/transfer-certificate' },
      { title: 'Leave application', file: 'leave-application.pdf' },
    ],
  },
  {
    title: 'Circulars and notices',
    items: [
      { title: 'Latest circular', file: 'latest-circular.pdf' },
      { title: 'Academic calendar', file: 'academic-calendar.pdf' },
      { title: 'Examination schedule', file: 'exam-schedule.pdf' },
    ],
  },
  {
    title: 'Syllabus',
    items: [
      { title: 'Pre-Primary syllabus', file: 'syllabus-pre-primary.pdf' },
      { title: 'Primary syllabus (Classes I – V)', file: 'syllabus-primary.pdf' },
      { title: 'Middle syllabus (Classes VI – VIII)', file: 'syllabus-middle.pdf' },
      { title: 'Secondary syllabus (Classes IX – X)', file: 'syllabus-secondary.pdf' },
    ],
  },
]
