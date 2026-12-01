import { Search, UserRoundSearch, MessageCircle } from 'lucide-react'
import Button from '../components/Button'
import { siteImages } from '../data/images'

const steps = [
  {
    icon: Search,
    title: 'Search Teachers',
    desc: 'Use subject, province, city and teaching mode filters to discover educators that match your goals.',
    image: siteImages.howSearch,
  },
  {
    icon: UserRoundSearch,
    title: 'Explore Profiles',
    desc: 'Review qualifications, experience, teaching approach and preferred learning formats.',
    image: siteImages.howExplore,
  },
  {
    icon: MessageCircle,
    title: 'Contact Your Teacher',
    desc: 'Send an inquiry directly from the profile page and coordinate schedules privately.',
    image: siteImages.howContact,
  },
]

export default function HowItWorks() {
  return (
    <div>
      <section className="relative overflow-hidden py-16">
        <img src={siteImages.hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="container-app relative mx-auto max-w-2xl text-center text-white">
          <h1 className="text-3xl font-extrabold sm:text-4xl">How It Works</h1>
          <p className="mt-3 text-white/75">
            A simple, transparent process for families and learners across Pakistan.
          </p>
        </div>
      </section>

      <div className="container-app py-10 lg:py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
              <div className="relative h-44">
                <img src={step.image} alt={step.title} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-lg">
                  {i + 1}
                </span>
              </div>
              <div className="p-7">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <step.icon size={22} />
                </div>
                <h2 className="text-lg font-bold text-navy">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center gap-3">
          <Button to="/teachers">Find Teachers</Button>
          <Button to="/register/teacher" variant="outline">Become a Teacher</Button>
        </div>
      </div>
    </div>
  )
}
