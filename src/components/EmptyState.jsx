import { Inbox } from 'lucide-react'
import Button from './Button'

export default function EmptyState({
  title = 'Nothing found',
  description = 'Try adjusting your filters or search terms.',
  actionLabel,
  onAction,
  icon: Icon = Inbox,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-light-blue text-primary">
        <Icon size={26} />
      </div>
      <h3 className="text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
      {actionLabel && onAction && (
        <Button className="mt-5" onClick={onAction} type="button">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
