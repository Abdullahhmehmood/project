import { teacherNotifications } from '../../data/mockExtras'
import { cn } from '../../utils/helpers'

export default function TeacherNotifications() {
  return (
    <div className="mx-auto max-w-2xl space-y-3">
      {teacherNotifications.map((n) => (
        <div
          key={n.id}
          className={cn(
            'rounded-2xl border border-slate-100 bg-white p-4 shadow-card',
            n.unread && 'ring-1 ring-primary/20'
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-navy">{n.text}</p>
            {n.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />}
          </div>
          <p className="mt-1 text-xs text-muted">{n.time}</p>
        </div>
      ))}
    </div>
  )
}
