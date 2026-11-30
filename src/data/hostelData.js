// Content for the T.M.H. Hostel & Residency page.
// Menu and timings below are SAMPLE data: replace with your real ones.
// Hostel fees are listed in HOSTEL_FEES below. Any "—" is shown as "To be updated".

export const HOSTEL = {
  // Set to true once the girls' hostel is running. While false it is shown as "Coming soon".
  girlsOperational: false,
}

export const HOSTEL_PILLARS = [
  { icon: 'shield', title: 'Safe living', text: 'Supervised premises, CCTV and a resident warden, so children are looked after day and night.' },
  { icon: 'book', title: 'Quality education', text: 'Study hours and evening classes so that classroom learning continues after school.' },
  { icon: 'heart', title: 'Holistic development', text: 'Healthy food, sports, routines and festivals that build discipline, health and character.' },
]

export const HOSTEL_SECTIONS = [
  {
    id: 'living',
    title: 'Hostel facilities and accommodation',
    text: 'A comfortable, clean and well-managed place to live and study.',
    tone: 'slate',
    cards: [
      { icon: 'home', title: 'Hostel overview', text: 'A residential learning environment on or near the school campus where students live, study and grow together.' },
      { icon: 'users', title: "Boys' hostel", text: 'Supervised accommodation for boys, managed by the hostel warden and staff.' },
      {
        icon: 'users',
        title: "Girls' hostel",
        text: 'Separate, supervised accommodation for girls.',
        badge: HOSTEL.girlsOperational ? undefined : 'Coming soon',
      },
      { icon: 'layers', title: 'Hostel infrastructure', text: 'Clean buildings with proper lighting, ventilation, drinking water and sanitation.' },
      { icon: 'bed', title: 'Rooms and accommodation', text: 'Shared rooms with a bed, storage and study space for every student.' },
      { icon: 'activity', title: 'Hostel facilities', text: 'Common rooms, study areas, laundry arrangements and space for indoor and outdoor games.' },
    ],
  },
  {
    id: 'mess',
    title: 'Mess and dining',
    text: 'Healthy, hygienic and balanced food for growing children.',
    cards: [
      { icon: 'utensils', title: 'Mess and dining facilities', text: 'A clean dining hall where meals are cooked and served under staff supervision.' },
      { icon: 'leaf', title: 'Balanced diet', text: 'Meals planned to give children the nutrition they need for study and play.' },
    ],
    cols: 2,
    // Hostel food features shown above the weekly menu
    checks: [
      'Hygienic & Nutritious Meals',
      'Daily Meditation & Yoga',
      'Fresh Seasonal Vegetables',
      'Weekly Special Sweet Dish',
      'Balanced Diet for Students',
      'Pure Drinking Water Facility',
    ],
    table: {
      caption: { title: 'Weekly Mess Menu', subtitle: 'साप्ताहिक भोजन सूची' },
      head: ['Day', 'Breakfast', 'Lunch', 'Evening Snacks', 'Dinner'],
      rows: [
        ['सोमवार (Monday)', 'पोहा मिर्च फ्राई', 'चावल दाल हरा सब्जी', 'भुजा मिक्स', 'रोटी सिजनल सब्जी'],
        ['मंगलवार (Tuesday)', 'आलू पराठा', 'चावल छोला सलाद', 'बिस्किट 1 पैकेट', 'रोटी सिजनल सब्जी, चावल का खीर'],
        ['बुधवार (Wednesday)', 'पूरी सब्जी', 'चावल मटर छोला सलाद', 'सूजी का हलवा', 'रोटी सिजनल सब्जी'],
        ['गुरुवार (Thursday)', 'रोटी चोखा फ्राई', 'कढ़ी चावल आलू भुजिया सलाद', 'भुजिया हल्दीराम / बिकाजी', 'रोटी सब्जी सेवई का खीर'],
        ['शुक्रवार (Friday)', 'पोहा मिर्च फ्राई', 'चावल दाल हरा सब्जी', 'समोसा', 'रोटी पनीर का सब्जी'],
        ['शनिवार (Saturday)', 'सिजनल मिक्स वेज पराठा चटनी', 'चावल काला चना छोला सलाद', 'मिक्स भुजा', 'खिचड़ी चोखा अचार'],
        ['रविवार (Sunday)', 'पूरी सब्जी मिक्स अचार', 'जीरा राइस दाल फ्राई मिक्स वेज', 'भुजा पकौड़ा', 'रोटी चना दाल तड़का सलाद'],
      ],
    },
    note: 'Please contact the hostel office for any change in the menu.',
  },
  {
    id: 'routine',
    title: 'Daily routine, study hours and academic support',
    text: 'A structured day helps children build discipline and good study habits.',
    tone: 'slate',
    cards: [
      { icon: 'clock', title: 'Daily routine', text: 'A fixed schedule for waking up, school, meals, study, games and sleep.' },
      { icon: 'book', title: 'Study hours and supervised learning', text: 'Fixed study periods under a supervisor, so homework and revision are done every day.' },
      { icon: 'bulb', title: 'Evening classes and academic support', text: 'Extra help in difficult subjects and guidance for tests and examinations.' },
    ],
    table: {
      caption: { title: 'The Moral Heights International School, Sheohar', subtitle: 'School Hostel Daily Time Table (5:30 AM – 10:00 PM)' },
      head: ['Time', 'Activity'],
      rows: [
        ['05:30 – 06:00 AM', 'Wake Up & Freshen Up'],
        ['06:00 – 07:00 AM', 'Bath & Personal Hygiene, Room Cleaning'],
        ['07:00 – 08:00 AM', 'Breakfast'],
        ['08:00 – 08:30 AM', 'Get Ready for School, Move to School'],
        ['08:30 AM – 01:30 PM', 'School Classes'],
        ['01:30 – 02:00 PM', 'Return to Hostel & Refreshments'],
        ['02:00 – 04:00 PM', 'Lunch / Rest / Personal Time'],
        ['04:00 – 06:00 PM', 'Tuition'],
        ['06:00 – 07:00 PM', 'Game and Refresh'],
        ['07:00 – 08:00 PM', 'Evening Study (School Homework)'],
        ['08:00 – 09:00 PM', 'Dinner'],
        ['09:00 – 09:30 PM', 'Prepare School Bag & Uniform for Next Day'],
        ['09:30 – 10:00 PM', 'Lights Off Preparation'],
        ['10:00 PM', 'Lights Off – Sleep'],
      ],
    },
  },
  {
    id: 'safety',
    title: 'Safety, health and hygiene',
    text: 'Parents can be at ease: care and supervision are part of everyday hostel life.',
    cards: [
      { icon: 'users', title: 'Hostel warden and management', text: 'A resident warden and trained staff look after the students round the clock.' },
      { icon: 'shield', title: 'Safety and security', text: 'Controlled entry and exit, visitor records and supervised movement of students.' },
      { icon: 'monitor', title: 'CCTV surveillance', text: 'Camera monitoring of common areas for the safety of every child.' },
      { icon: 'heart', title: 'Health and hygiene', text: 'Clean rooms and washrooms, safe drinking water, first aid and help from a doctor when needed.' },
    ],
    cols: 4,
  },
  {
    id: 'recreation',
    title: 'Recreation, sports and festivals',
    text: 'Life in the hostel is about more than study.',
    tone: 'slate',
    cards: [
      { icon: 'star', title: 'Recreation and indoor games', text: 'Carrom, chess, reading and other indoor activities for free time.' },
      { icon: 'activity', title: 'Outdoor sports', text: 'Regular games and physical activity on the playground.' },
      { icon: 'sun', title: 'Festival celebrations', text: 'Students celebrate national and cultural festivals together as one family.' },
    ],
  },
  {
    id: 'rules',
    title: 'Hostel rules and regulations',
    text: 'Clear rules keep the hostel safe, peaceful and fair for everyone.',
    checks: [
      'Wake up on time every day',
      'Wear neat and clean uniform',
      'Keep your room clean and organized',
      'Maintain silence during study hours',
      'Respect wardens, teachers, and fellow students',
      'No mobile phones or electronic gadgets allowed without permission',
      'Participate in games and physical activities daily',
      'Be punctual for meals and prayers',
      'Do not leave the hostel without permission',
      'Lights must be switched off by 10:00 PM',
    ],
    note: 'These are the hostel rules. The complete hostel rule book is given at the time of admission.',
  },
  {
    id: 'admission',
    title: 'Hostel admission, fees and documents',
    text: 'Hostel admission is available subject to seats and the hostel facilities in operation.',
    tone: 'slate',
    steps: [
      { title: 'Enquire', text: 'Send the hostel enquiry form or call the hostel office.' },
      { title: 'Visit the hostel', text: 'See the rooms, mess and facilities, and meet the warden.' },
      { title: 'Submit the form', text: 'Fill the hostel admission form with the required documents.' },
      { title: 'Confirm seat', text: 'Pay the hostel fee and receive the hostel rule book.' },
    ],
  },
]

export const HOSTEL_FEES = {
  head: ['Class', 'Hostel fee with Academic (monthly)'],
  rows: [
    ['Nursery to 4th', '₹ 6,000'],
    ['5th to 8th', '₹ 7,000'],
    ['9th to 12th', '₹ 8,000'],
  ],
}

export const HOSTEL_DOCUMENTS = [
  'Completed hostel admission form',
  'School admission confirmation (or transfer certificate for new students)',
  'Birth certificate or age proof',
  'Passport-size photographs of the student and parent / guardian',
  'Identity and address proof of parent / guardian',
  'Medical information and any allergy or health details',
  'Details of local guardian and emergency contacts',
]

export const PARENT_COMMUNICATION = [
  { icon: 'phone', title: 'Regular phone calls', text: 'Fixed times when students can talk to their parents.' },
  { icon: 'message', title: 'Updates from the warden', text: 'Parents are informed about health, behaviour and any important event.' },
  { icon: 'users', title: 'Parent meetings', text: 'Meetings with parents to share progress in studies and hostel life.' },
  { icon: 'home', title: 'Visiting days', text: 'Fixed days and times when parents can visit their child.' },
]
