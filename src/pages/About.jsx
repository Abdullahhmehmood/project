import { Target, ShieldCheck, HeartHandshake } from 'lucide-react'
import { siteImages } from '../data/images'

export default function About() {
  return (
    <div>
      <section className="relative overflow-hidden py-20">
        <img src={siteImages.about} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/92 to-primary/75" />
        <div className="container-app relative max-w-3xl text-white">
          <h1 className="text-3xl font-extrabold sm:text-4xl">About Pakistan Teacher Portal</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/80">
            We are building Pakistan&apos;s trusted marketplace for discovering qualified teachers, tutors and skill instructors — with clarity, professionalism and nationwide reach.
          </p>
        </div>
      </section>

      <div className="container-app py-12 lg:py-16">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              text: 'Make quality teaching discoverable for every learner, from major cities to growing communities.',
            },
            {
              icon: ShieldCheck,
              title: 'Trust First',
              text: 'Profiles are reviewed before publication so families can browse with confidence.',
            },
            {
              icon: HeartHandshake,
              title: 'For Educators',
              text: 'Teachers get a professional listing, inquiry inbox and tools to manage their presence.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light text-white shadow-md shadow-primary/20">
                <item.icon size={22} />
              </div>
              <h2 className="text-lg font-bold text-navy">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card lg:grid-cols-2">
          <img src={siteImages.tutoring} alt="Learning session" className="h-64 w-full object-cover lg:h-full" />
          <div className="flex flex-col justify-center p-8">
            <h2 className="text-2xl font-extrabold text-navy">Built for Pakistani learners</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              From Matric and Intermediate support to freelancing skills and IELTS coaching, Pakistan Teacher Portal helps families find the right educator faster — online or in person.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
