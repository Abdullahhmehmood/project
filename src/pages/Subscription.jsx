import { Check } from 'lucide-react'
import Button from '../components/Button'
import { subscriptionPlan } from '../data/mockExtras'
import { formatPKR } from '../utils/helpers'
import { useAppStore } from '../hooks/useAppStore'
import { siteImages } from '../data/images'

export default function Subscription() {
  const { user, subscribeTeacher, showToast } = useAppStore()

  const handleSubscribe = () => {
    if (user.role === 'teacher' && user.teacherId) {
      subscribeTeacher(user.teacherId)
    } else {
      showToast('Demo subscription recorded. Register as a teacher to activate on your profile.')
    }
  }

  return (
    <div>
      <section className="relative overflow-hidden py-16">
        <img src={siteImages.subscription} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="container-app relative text-center text-white">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Teacher Subscription</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/75">
            Students and parents browse for free. Teachers unlock a professional listing with one annual plan.
          </p>
        </div>
      </section>

      <div className="container-app py-10 lg:py-16">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-primary/20 bg-white p-8 shadow-card-hover ring-1 ring-primary/10">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Most Popular</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy">{subscriptionPlan.name}</h2>
            <p className="mt-4">
              <span className="text-4xl font-extrabold text-navy">{formatPKR(subscriptionPlan.price)}</span>
              <span className="text-muted"> / {subscriptionPlan.period}</span>
            </p>
            <ul className="mt-8 space-y-3">
              {subscriptionPlan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-text">
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-light-blue text-primary">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={handleSubscribe}>Subscribe Now</Button>
            <Button to="/register/teacher" variant="outline">Create Teacher Account</Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl">
          <img src={siteImages.classroom} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/70 to-navy/40" />
          <div className="relative flex h-full min-h-[320px] flex-col justify-end p-8 text-white">
            <h3 className="text-xl font-bold">For Students & Parents</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Searching, filtering and viewing teacher profiles is completely free. Contact teachers when you find the right fit — no subscription required.
            </p>
            <Button to="/teachers" variant="white" className="mt-6 self-start">
              Browse Teachers Free
            </Button>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}
