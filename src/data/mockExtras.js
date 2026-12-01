import { testimonialPhotos } from './images'

export const students = [
  { id: 's1', name: 'Ahmed Hassan', email: 'ahmed.hassan@email.com', city: 'Lahore', joined: '2025-08-12', status: 'active' },
  { id: 's2', name: 'Sara Ali', email: 'sara.ali@email.com', city: 'Karachi', joined: '2025-09-03', status: 'active' },
  { id: 's3', name: 'Hamza Tariq', email: 'hamza.tariq@email.com', city: 'Islamabad', joined: '2025-07-21', status: 'active' },
  { id: 's4', name: 'Iqra Nawaz', email: 'iqra.nawaz@email.com', city: 'Faisalabad', joined: '2025-10-05', status: 'active' },
  { id: 's5', name: 'Yousuf Khan', email: 'yousuf.khan@email.com', city: 'Peshawar', joined: '2025-11-01', status: 'active' },
  { id: 's6', name: 'Mehwish Rauf', email: 'mehwish.rauf@email.com', city: 'Multan', joined: '2025-06-18', status: 'inactive' },
]

export const inquiries = [
  {
    id: 'inq1',
    teacherId: 't1',
    studentName: 'Ahmed Hassan',
    studentEmail: 'ahmed.hassan@email.com',
    studentPhone: '+92 300 1112233',
    subject: 'Mathematics – O Level',
    message: 'Assalamualaikum. I need help with O-Level Maths, especially algebra and trigonometry. Are you available evenings?',
    date: '2025-11-28',
    status: 'new',
  },
  {
    id: 'inq2',
    teacherId: 't1',
    studentName: 'Bushra Malik',
    studentEmail: 'bushra.malik@email.com',
    studentPhone: '+92 321 4445566',
    subject: 'Physics Intermediate',
    message: 'Looking for weekly Physics sessions for my daughter in Intermediate Part 1.',
    date: '2025-11-25',
    status: 'replied',
  },
  {
    id: 'inq3',
    teacherId: 't2',
    studentName: 'Hamza Tariq',
    studentEmail: 'hamza.tariq@email.com',
    studentPhone: '+92 333 7778899',
    subject: 'Web Development',
    message: 'I want to start freelancing. Can you teach React and Node from scratch?',
    date: '2025-11-27',
    status: 'new',
  },
  {
    id: 'inq4',
    teacherId: 't3',
    studentName: 'Sara Ali',
    studentEmail: 'sara.ali@email.com',
    studentPhone: '+92 312 2223344',
    subject: 'IELTS Preparation',
    message: 'Need IELTS Academic coaching for March exam. Prefer online classes.',
    date: '2025-11-20',
    status: 'replied',
  },
  {
    id: 'inq5',
    teacherId: 't5',
    studentName: 'Iqra Nawaz',
    studentEmail: 'iqra.nawaz@email.com',
    studentPhone: '+92 345 9988776',
    subject: 'Graphic Design',
    message: 'Interested in Photoshop and Illustrator for a freelance start.',
    date: '2025-11-22',
    status: 'new',
  },
  {
    id: 'inq6',
    teacherId: 't9',
    studentName: 'Yousuf Khan',
    studentEmail: 'yousuf.khan@email.com',
    studentPhone: '+92 301 5566778',
    subject: 'ECAT Physics',
    message: 'Preparing for ECAT. Need rigorous problem-solving practice.',
    date: '2025-11-18',
    status: 'closed',
  },
]

export const payments = [
  { id: 'pay1', teacherId: 't1', teacherName: 'Ayesha Khan', amount: 3000, method: 'JazzCash', status: 'paid', date: '2025-03-15', reference: 'JC-882341' },
  { id: 'pay2', teacherId: 't2', teacherName: 'Muhammad Ali Raza', amount: 3000, method: 'Bank Transfer', status: 'paid', date: '2025-06-01', reference: 'BT-441902' },
  { id: 'pay3', teacherId: 't3', teacherName: 'Fatima Zahra', amount: 3000, method: 'Easypaisa', status: 'paid', date: '2025-01-10', reference: 'EP-110283' },
  { id: 'pay4', teacherId: 't4', teacherName: 'Imran Ahmed', amount: 3000, method: 'Card', status: 'paid', date: '2025-04-20', reference: 'CD-992110' },
  { id: 'pay5', teacherId: 't5', teacherName: 'Sana Malik', amount: 3000, method: 'JazzCash', status: 'paid', date: '2025-08-01', reference: 'JC-334521' },
  { id: 'pay6', teacherId: 't10', teacherName: 'Bilal Sheikh', amount: 3000, method: 'Easypaisa', status: 'pending', date: '2025-11-25', reference: 'EP-778821' },
  { id: 'pay7', teacherId: 't13', teacherName: 'Nida Asif', amount: 3000, method: 'Bank Transfer', status: 'failed', date: '2025-11-20', reference: 'BT-556610' },
  { id: 'pay8', teacherId: 't8', teacherName: 'Usman Farooq', amount: 3000, method: 'JazzCash', status: 'paid', date: '2025-09-01', reference: 'JC-221098' },
]

export const testimonials = [
  {
    id: 1,
    name: 'Nadia Akhtar',
    role: 'Parent, Lahore',
    image: testimonialPhotos[1],
    quote:
      'We found an excellent Maths teacher for our son within days. The profiles are detailed and the inquiry process is simple.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Fahad Rehman',
    role: 'Student, Karachi',
    image: testimonialPhotos[2],
    quote:
      'Pakistan Teacher Portal connected me with an IELTS trainer who helped me score Band 7.5. Highly recommended.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Saima Jamil',
    role: 'Teacher, Islamabad',
    image: testimonialPhotos[3],
    quote:
      'As a tutor, the annual listing gives me steady inquiries from serious students. The dashboard is clean and professional.',
    rating: 5,
  },
]

export const faqs = [
  {
    question: 'Is browsing teachers free for students and parents?',
    answer:
      'Yes. Students and parents can search, filter and view teacher profiles at no cost. You only contact teachers when you are ready.',
  },
  {
    question: 'How much does it cost for teachers to list?',
    answer:
      'Teachers pay a simple annual listing fee of PKR 3,000. This includes a public profile, directory listing and student inquiry access.',
  },
  {
    question: 'Can I take classes online?',
    answer:
      'Many teachers offer Online, Physical, or Both modes. Use the Teaching Mode filter on Find Teachers to narrow your search.',
  },
  {
    question: 'How do I contact a teacher?',
    answer:
      'Open a teacher profile and use the Send Inquiry button. Your message is shared with the teacher so they can respond directly.',
  },
  {
    question: 'Are teacher profiles verified?',
    answer:
      'Profiles go through an admin review process before appearing publicly. Always discuss qualifications and schedules directly with the teacher.',
  },
]

export const homeStats = [
  { label: 'Expert Teachers', value: '2,400+', key: 'teachers' },
  { label: 'Subjects Available', value: '120+', key: 'subjects' },
  { label: 'Cities Covered', value: '50+', key: 'cities' },
  { label: 'Learning Opportunities', value: '15,000+', key: 'opportunities' },
]

export const subscriptionPlan = {
  name: 'Teacher Annual Listing Plan',
  price: 3000,
  currency: 'PKR',
  period: 'Year',
  features: [
    'Professional public profile',
    'Teacher directory listing',
    'Location-based discovery',
    'Subject-based discovery',
    'Student inquiries',
    'Profile management dashboard',
  ],
}

export const adminNotifications = [
  { id: 'n1', text: 'New teacher registration: Bilal Sheikh', time: '2 hours ago', type: 'info' },
  { id: 'n2', text: 'Payment pending for Nida Asif', time: '5 hours ago', type: 'warning' },
  { id: 'n3', text: 'Subscription expired: Zainab Hussain', time: '1 day ago', type: 'alert' },
]

export const teacherNotifications = [
  { id: 'tn1', text: 'New inquiry from Ahmed Hassan', time: '3 hours ago', unread: true },
  { id: 'tn2', text: 'Your profile was viewed 24 times this week', time: '1 day ago', unread: true },
  { id: 'tn3', text: 'Subscription renews on 15 Mar 2026', time: '3 days ago', unread: false },
]
