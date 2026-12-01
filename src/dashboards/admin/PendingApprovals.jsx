import Button from '../../components/Button'
import EmptyState from '../../components/EmptyState'
import { useAppStore } from '../../hooks/useAppStore'

export default function PendingApprovals() {
  const { teachers, setTeacherStatus } = useAppStore()
  const pending = teachers.filter((t) => t.status === 'pending')

  if (pending.length === 0) {
    return <EmptyState title="All caught up" description="There are no teachers waiting for approval." />
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {pending.map((t) => (
        <article key={t.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
          <div className="flex items-center gap-3">
            <img src={t.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
            <div>
              <h3 className="font-bold text-navy">{t.name}</h3>
              <p className="text-sm text-muted">
                {t.city} · {t.qualification}
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {t.subjects.slice(0, 3).map((s) => (
              <span key={s} className="rounded-lg bg-surface px-2 py-1 text-xs font-medium">
                {s}
              </span>
            ))}
          </div>
          <p className="mt-3 line-clamp-3 text-sm text-muted">{t.about}</p>
          <div className="mt-4 flex gap-2">
            <Button size="sm" className="flex-1" onClick={() => setTeacherStatus(t.id, 'approved')}>
              Approve
            </Button>
            <Button size="sm" variant="danger" className="flex-1" onClick={() => setTeacherStatus(t.id, 'rejected')}>
              Reject
            </Button>
          </div>
        </article>
      ))}
    </div>
  )
}
