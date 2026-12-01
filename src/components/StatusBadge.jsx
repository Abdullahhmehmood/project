import { cn } from '../utils/helpers'

const styles = {
  approved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/15',
  new: 'bg-sky-50 text-sky-700 ring-sky-600/15',
  replied: 'bg-indigo-50 text-indigo-700 ring-indigo-600/15',
  closed: 'bg-slate-100 text-slate-600 ring-slate-500/10',
  expired: 'bg-orange-50 text-orange-700 ring-orange-600/15',
  suspended: 'bg-red-50 text-red-700 ring-red-600/15',
  rejected: 'bg-red-50 text-red-700 ring-red-600/15',
  failed: 'bg-red-50 text-red-700 ring-red-600/15',
  inactive: 'bg-slate-100 text-slate-600 ring-slate-500/10',
  Online: 'bg-violet-50 text-violet-700 ring-violet-600/15',
  Physical: 'bg-teal-50 text-teal-700 ring-teal-600/15',
  Both: 'bg-blue-50 text-blue-700 ring-blue-600/15',
}

export default function StatusBadge({ status, className = '' }) {
  const key = status || 'pending'
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset',
        styles[key] || styles.pending,
        className
      )}
    >
      {status}
    </span>
  )
}
