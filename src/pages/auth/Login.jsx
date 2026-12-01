import { Link } from 'react-router-dom'
import { GraduationCap, Shield, Users, ArrowRight } from 'lucide-react'
import AuthShell from '../../components/AuthShell'

const cards = [
  {
    to: '/login/student',
    title: 'Student / Parent',
    desc: 'Browse teachers, save profiles and send inquiries.',
    icon: Users,
    tone: 'bg-sky-50 text-sky-700 ring-sky-200',
  },
  {
    to: '/login/teacher',
    title: 'Teacher',
    desc: 'Access your dashboard, inquiries and subscription.',
    icon: GraduationCap,
    tone: 'bg-primary/10 text-primary ring-primary/20',
  },
  {
    to: '/login/admin',
    title: 'Admin',
    desc: 'Manage teachers, approvals, payments and reports.',
    icon: Shield,
    tone: 'bg-navy/10 text-navy ring-navy/15',
  },
]

export default function Login() {
  return (
    <AuthShell role="hub" backTo="/">
      <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">Choose how to sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Separate secure login experiences for students, teachers and admins.
        </p>

        <div className="mt-7 space-y-3">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-surface/70 p-4 transition hover:-translate-y-0.5 hover:border-primary/20 hover:bg-white hover:shadow-card"
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${card.tone}`}>
                  <Icon size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-navy">{card.title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{card.desc}</span>
                </span>
                <ArrowRight size={18} className="text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            )
          })}
        </div>

        <div className="mt-7 rounded-2xl bg-light-blue/70 p-4 text-sm text-primary">
          New here?{' '}
          <Link to="/register/student" className="font-semibold underline-offset-2 hover:underline">
            Student register
          </Link>
          {' · '}
          <Link to="/register/teacher" className="font-semibold underline-offset-2 hover:underline">
            Become a teacher
          </Link>
        </div>
      </div>
    </AuthShell>
  )
}
