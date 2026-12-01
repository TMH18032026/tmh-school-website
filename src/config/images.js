import { asset } from './asset'

// ALL website photos are set here, in one place.
// Replace any URL with your own: a full web link (https://...) or a file you put in
// the public/ folder (for example asset('/gallery/annual-day.jpg')).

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

  // Hostel page banner. Left empty on purpose (no real hostel photo yet).
  // To show one: put the photo in public/hostel/ and write  hostel: asset('/hostel/hostel-1.jpg'),
  hostel: '',

  // Home page "Life at our school" (6 photos, in this order)
  galleryHome: [
    asset('/school/school-1.jpg'),
    asset('/school/school-3.jpg'),
    asset('/school/class-1.jpg'),
    asset('/school/class-3.jpg'),
    asset('/school/class-2.jpg'),
    asset('/school/class-5.jpg'),
  ],

  // Home page hero: slideshow behind the headline (changes every 5 seconds)
  heroSlides: [
    asset('/school/school-2.jpg'),
    asset('/school/school-1.jpg'),
    asset('/school/class-3.jpg'),
    asset('/school/school-3.jpg'),
    asset('/school/class-2.jpg'),
  ],
}
