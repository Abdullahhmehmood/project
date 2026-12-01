import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Laptop,
  Languages,
  Palette,
  Briefcase,
  HeartPulse,
  Search,
  UserRoundSearch,
  MessageCircle,
  ArrowRight,
  Star,
  ChevronDown,
  Users,
  MapPin,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'
import SearchBar from '../components/SearchBar'
import TeacherCard from '../components/TeacherCard'
import Button from '../components/Button'
import { useAppStore } from '../hooks/useAppStore'
import { homeStats, testimonials, faqs } from '../data/mockExtras'
import { siteImages, categoryImages } from '../data/images'

const iconMap = {
  BookOpen,
  Laptop,
  Languages,
  Palette,
  Briefcase,
  HeartPulse,
}

export default function Home() {
  const navigate = useNavigate()
  const { teachers, categories } = useAppStore()
  const featured = teachers.filter((t) => t.featured && t.status === 'approved').slice(0, 6)
  const [search, setSearch] = useState({ subject: '', province: '', city: '' })
  const [openFaq, setOpenFaq] = useState(0)

  const handleSearch = (values) => {
    const params = new URLSearchParams()
    if (values.subject) params.set('subject', values.subject)
    if (values.province) params.set('province', values.province)
    if (values.city) params.set('city', values.city)
    navigate(`/teachers?${params.toString()}`)
  }

  const howSteps = [
    {
      icon: Search,
      title: 'Search Teachers',
      desc: 'Filter by subject, city, experience and teaching mode.',
      image: siteImages.howSearch,
    },
    {
      icon: UserRoundSearch,
      title: 'Explore Profiles',
      desc: 'Review qualifications, approach and teaching preferences.',
      image: siteImages.howExplore,
    },
    {
      icon: MessageCircle,
      title: 'Contact Your Teacher',
      desc: 'Send an inquiry and start your learning journey.',
      image: siteImages.howContact,
    },
  ]

  return (
    <div>
      {/* Hero — full bleed photo */}
      <section className="relative min-h-[88vh] overflow-hidden">
        <img
          src={siteImages.hero}
          alt="Students learning with a teacher"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(30,79,214,0.35),transparent_50%)]" />

        <div className="container-app relative grid min-h-[88vh] items-center gap-10 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur">
              <Sparkles size={14} className="text-accent" />
              Pakistan&apos;s Premium Teacher Discovery Platform
            </p>
            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Find the Right Teacher for Your Learning Journey.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
              Discover experienced teachers, professional instructors and skilled trainers across Pakistan.
            </p>
            <div className="mt-8">
              <SearchBar values={search} onChange={setSearch} onSearch={handleSearch} />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-accent" /> Verified profiles
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} className="text-sky-300" /> Nationwide coverage
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative hidden lg:block"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
              <img
                src={siteImages.heroSide}
                alt="Teacher guiding a student"
                className="h-[520px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-3">
                {featured.slice(0, 2).map((t) => (
                  <div key={t.id} className="flex items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-lg backdrop-blur">
                    <img src={t.image} alt={t.name} className="h-12 w-12 rounded-xl object-cover" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-navy">{t.name}</p>
                      <p className="truncate text-xs text-muted">{t.subjects[0]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -left-6 top-10 rounded-2xl bg-white px-4 py-3 shadow-xl">
              <p className="text-xs font-semibold text-muted">Trusted educators</p>
              <p className="text-lg font-extrabold text-navy">2,400+</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-app relative z-10 -mt-10">
        <div className="grid gap-4 rounded-3xl border border-slate-100 bg-white/95 p-4 shadow-card backdrop-blur sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {homeStats.map((stat, i) => {
            const icons = [Users, BookOpen, MapPin, Sparkles]
            const Icon = icons[i]
            return (
              <div key={stat.key} className="flex items-center gap-4 rounded-2xl bg-surface/80 p-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light text-white shadow-md shadow-primary/25">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-navy">{stat.value}</p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Categories with photos */}
      <section className="container-app py-16 lg:py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="section-title">Popular Categories</h2>
          <p className="mt-2 text-muted">Explore teaching fields tailored to every learning goal.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || BookOpen
            const img = categoryImages[cat.imageKey || cat.id]
            return (
              <Link
                key={cat.id}
                to={`/teachers?category=${cat.id}`}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={img}
                    alt={cat.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow">
                    <Icon size={18} />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-navy">{cat.name}</h3>
                  <p className="mt-2 text-sm text-muted">{cat.description}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Browse teachers <ArrowRight size={14} />
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Teachers */}
      <section className="relative overflow-hidden py-16 lg:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-light-blue/40 to-white" />
        <div className="container-app relative">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">Featured Teachers</h2>
              <p className="mt-2 text-muted">Handpicked educators with proven teaching experience.</p>
            </div>
            <Button to="/teachers" variant="outline">View All Teachers</Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t) => (
              <TeacherCard key={t.id} teacher={t} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works with images */}
      <section id="how-it-works" className="container-app py-16 lg:py-20">
        <div className="mb-10 text-center">
          <h2 className="section-title">How It Works</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            Three simple steps to connect with the right teacher.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {howSteps.map((step, i) => (
            <div key={step.title} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
              <div className="relative h-40">
                <img src={step.image} alt={step.title} className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-lg">
                  {i + 1}
                </span>
              </div>
              <div className="p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <step.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Become a Teacher CTA with photo */}
      <section className="container-app pb-16 lg:pb-20">
        <div className="relative overflow-hidden rounded-[2rem] shadow-card-hover">
          <img
            src={siteImages.becomeTeacher}
            alt="Teacher in classroom"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-primary-dark/90 to-primary/75" />
          <div className="relative grid items-center gap-8 p-8 text-white md:p-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Share Your Expertise. Reach More Students.</h2>
              <p className="mt-3 text-white/80">
                Join Pakistan Teacher Portal with an annual listing plan of PKR 3,000 and get discovered by students across the country.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/register/teacher" variant="white">Become a Teacher</Button>
                <Button to="/subscription" variant="whiteOutline">View Pricing</Button>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-md">
              <p className="text-sm font-semibold text-white/70">Annual Listing Includes</p>
              <ul className="mt-4 space-y-3 text-sm">
                {['Professional public profile', 'Directory & location discovery', 'Student inquiry inbox', 'Profile management tools'].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-app">
          <div className="mb-10 text-center">
            <h2 className="section-title">What Learners Say</h2>
            <p className="mt-2 text-muted">Trusted by parents, students and educators.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.id} className="rounded-2xl border border-slate-100 bg-surface p-6 shadow-card">
                <div className="mb-4 flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow"
                  />
                  <div>
                    <p className="font-bold text-navy">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
                <div className="mb-3 flex gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-text">&ldquo;{t.quote}&rdquo;</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-app py-16 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.question} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span className="font-semibold text-navy">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-muted transition ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
