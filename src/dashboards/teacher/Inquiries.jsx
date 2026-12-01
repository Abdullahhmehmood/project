import StatusBadge from '../../components/StatusBadge'
import Button from '../../components/Button'
import EmptyState from '../../components/EmptyState'
import { useAppStore } from '../../hooks/useAppStore'
import { formatDate } from '../../utils/helpers'

export default function TeacherInquiries() {
  const { user, teachers, inquiries, updateInquiryStatus } = useAppStore()
  const teacher = teachers.find((t) => t.id === user.teacherId) || teachers[0]
  const mine = inquiries.filter((i) => i.teacherId === teacher?.id)

  if (!teacher) return null

  return (
    <div className="space-y-4">
      {mine.length === 0 ? (
        <EmptyState title="No inquiries yet" description="When students contact you, their messages will appear here." />
      ) : (
        mine.map((inq) => (
          <article key={inq.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-navy">{inq.studentName}</h3>
                <p className="text-sm text-muted">
                  {inq.studentEmail} · {inq.studentPhone}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">{formatDate(inq.date)}</span>
                <StatusBadge status={inq.status} />
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold text-primary">{inq.subject}</p>
            <p className="mt-2 text-sm leading-relaxed text-text">{inq.message}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {inq.status === 'new' && (
                <Button size="sm" onClick={() => updateInquiryStatus(inq.id, 'replied')}>
                  Mark Replied
                </Button>
              )}
              {inq.status !== 'closed' && (
                <Button size="sm" variant="soft" onClick={() => updateInquiryStatus(inq.id, 'closed')}>
                  Close
                </Button>
              )}
            </div>
          </article>
        ))
      )}
    </div>
  )
}
