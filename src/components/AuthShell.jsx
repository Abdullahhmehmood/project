import { Link } from 'react-router-dom'
import { GraduationCap, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteImages } from '../data/images'

const themes = {
  student: {
    badge: 'Student / Parent Access',
    title: 'Learn from Pakistan’s best teachers.',
    points: [
      'Browse teachers free nationwide',
      'Filter by city, subject and mode',
      'Send inquiries in one click',
    ],
    image: siteImages.tutoring,
  },
  teacher: {
    badge: 'Teacher Portal',
    title: 'Grow your teaching presence.',
    points: [
      'Professional public profile',
      'Manage inquiries & subjects',
      'Annual listing from PKR 3,000',
    ],
    image: siteImages.classroom,
  },
  admin: {
    badge: 'Admin Console',
    title: 'Operate the teacher marketplace.',
    points: [
      'Approve teacher profiles',
      'Track subscriptions & payments',
      'Manage categories and locations',
    ],
    image: siteImages.howExplore,
  },
  hub: {
    badge: 'Pakistan Teacher Portal',
    title: 'One platform. Every role.',
    points: [
      'Students discover trusted teachers',
      'Teachers build professional listings',
      'Admins keep quality high',
    ],
    image: siteImages.hero,
  },
}

export default function AuthShell({ role = 'hub', children, backTo = '/' }) {
  const theme = themes[role] || themes.hub

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-surface">
      <div className="grid min-h-[inherit] lg:grid-cols-2">
        <motion.aside
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between"
        >
          <img src={theme.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/85 to-primary/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_45%)]" />

          <div className="relative p-10 text-white">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                <GraduationCap size={20} />
              </span>
              <span className="text-sm font-extrabold leading-tight">
                Pakistan Teacher
                <span className="block text-sky-200">Portal</span>
              </span>
            </Link>
          </div>

          <div className="relative max-w-md px-10 pb-6 text-white">
            <p className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/15 backdrop-blur">
              {theme.badge}
            </p>
            <h2 className="text-3xl font-extrabold leading-tight xl:text-4xl">{theme.title}</h2>
            <ul className="mt-8 space-y-3">
              {theme.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-white/85">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <p className="relative px-10 pb-10 text-xs text-white/50">
            Demo frontend — any password works for preview logins.
          </p>
        </motion.aside>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center px-4 py-10 sm:px-8"
        >
          <div className="w-full max-w-md">
            <Link
              to={backTo}
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-primary"
            >
              <ArrowLeft size={16} /> Back
            </Link>
            {children}
          </div>
        </motion.section>
      </div>
    </div>
  )
}
