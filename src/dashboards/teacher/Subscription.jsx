import { Check } from 'lucide-react'
import Button from '../../components/Button'
import StatusBadge from '../../components/StatusBadge'
import { useAppStore } from '../../hooks/useAppStore'
import { subscriptionPlan } from '../../data/mockExtras'
import { formatDate, formatPKR } from '../../utils/helpers'

export default function TeacherSubscription() {
  const { user, teachers, subscribeTeacher } = useAppStore()
  const teacher = teachers.find((t) => t.id === user.teacherId) || teachers[0]
  const sub = teacher?.subscription

  if (!teacher) return null

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold text-navy">{subscriptionPlan.name}</h2>
        <StatusBadge status={sub?.status || 'pending'} />
      </div>
      <p className="mt-4 text-3xl font-extrabold text-primary">
        {formatPKR(3000)} <span className="text-base font-medium text-muted">/ Year</span>
      </p>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-surface p-4">
          <dt className="text-xs font-medium text-muted">Payment Status</dt>
          <dd className="mt-1 font-semibold capitalize text-navy">{sub?.status || 'pending'}</dd>
        </div>
        <div className="rounded-xl bg-surface p-4">
          <dt className="text-xs font-medium text-muted">Activation Date</dt>
          <dd className="mt-1 font-semibold text-navy">{formatDate(sub?.activatedAt)}</dd>
        </div>
        <div className="rounded-xl bg-surface p-4 sm:col-span-2">
          <dt className="text-xs font-medium text-muted">Expiry Date</dt>
          <dd className="mt-1 font-semibold text-navy">{formatDate(sub?.expiresAt)}</dd>
        </div>
      </dl>

      <ul className="mt-6 space-y-2">
        {subscriptionPlan.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-text">
            <Check size={16} className="text-primary" /> {f}
          </li>
        ))}
      </ul>

      {sub?.status !== 'active' && (
        <Button className="mt-6" onClick={() => subscribeTeacher(teacher.id)}>
          Subscribe Now (Demo)
        </Button>
      )}
    </div>
  )
}
