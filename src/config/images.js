import { asset } from './asset'

// ALL website photos are set here, in one place.
// Replace any URL with your own: a full web link (https://...) or a file you put in
// the public/ folder (for example asset('/gallery/annual-day.jpg')).
// The links below are temporary sample photos from picsum.photos.

const sample = (name, w = 1200, h = 800) => `https://picsum.photos/seed/tmh-${name}/${w}/${h}`

export const images = {
  // Home page
  hero: asset('/school/school-2.jpg'),
  about: asset('/school/school-1.jpg'),

  // Real school photos (files are in public/school/). Used by the home page showcase.
  school: [
    { src: asset('/school/school-1.jpg'), label: 'School entrance', text: 'Our welcoming main gate' },
    { src: asset('/school/school-2.jpg'), label: 'Campus lane', text: 'Easy to reach, in the heart of Laxmipur' },
    { src: asset('/school/school-3.jpg'), label: 'School building', text: 'Bright, airy two-storey building' },
  ],
  classrooms: [
    { src: asset('/school/class-1.jpg'), label: 'Lesson in progress', text: 'Students listening and taking notes' },
    { src: asset('/school/class-2.jpg'), label: 'Learning together', text: 'Full classroom, full attention' },
    { src: asset('/school/class-3.jpg'), label: 'Interactive teaching', text: 'Concepts explained on the whiteboard' },
    { src: asset('/school/class-4.jpg'), label: 'Focused students', text: 'Active, curious young minds' },
    { src: asset('/school/class-5.jpg'), label: 'Learning for life', text: 'Teacher-led discussion' },
  ],
  admissionFlyer: asset('/school/admission-flyer.jpg'),
  tourVideo: asset('/video/school-tour.mp4'),
  tourPoster: asset('/video/school-tour-poster.jpg'),

  // Director and Principal photos (square works best)
  director: sample('director', 600, 600),
  principal: sample('principal', 600, 600),

  // Hostel page
  hostel: sample('hostel', 1000, 700),

  // Home page "Life at our school" (6 photos, in this order)
  galleryHome: [
    asset('/school/school-1.jpg'),
    asset('/school/school-3.jpg'),
    asset('/school/class-1.jpg'),
    asset('/school/class-3.jpg'),
    asset('/school/class-2.jpg'),
    asset('/school/class-5.jpg'),
  ],

  // Gallery page (20 photos, same order as GALLERY_ITEMS in src/data/schoolData.js)
  gallery: [
    asset('/school/school-3.jpg'), // School building
    sample('g-2', 800, 800), // Playground view
    asset('/school/class-3.jpg'), // Smart class
    asset('/school/class-2.jpg'), // Group study
    sample('g-5', 800, 800), // Science lab
    sample('g-6', 800, 800), // Computer lab
    asset('/school/class-4.jpg'), // Library hour
    sample('g-8', 800, 800), // Sports Day
    sample('g-9', 800, 800), // Football
    sample('g-10', 800, 800), // Music & Dance
    sample('g-11', 800, 800), // Art & Craft
    sample('g-12', 800, 800), // Annual Function
    sample('g-13', 800, 800), // Independence Day
    sample('g-14', 800, 800), // Republic Day
    sample('g-15', 800, 800), // Educational tour
    sample('g-16', 800, 800), // Hostel life
    sample('g-17', 800, 800), // Hostel room
    sample('g-18', 800, 800), // Hostel mess
    sample('g-19', 800, 800), // Hostel celebration
    sample('g-20', 800, 800), // School bus
  ],
}
