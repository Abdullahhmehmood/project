import { Eye, MessageSquare, BadgeCheck, CalendarDays, Percent } from 'lucide-react'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'
import { formatDate } from '../../utils/helpers'

export default function TeacherOverview() {
  const { user, teachers, inquiries } = useAppStore()
  const teacher = teachers.find((t) => t.id === user.teacherId) || teachers[0]
  const myInquiries = inquiries.filter((i) => i.teacherId === teacher?.id).slice(0, 5)

  if (!teacher) {
    return <p className="text-muted">No teacher profile linked.</p>
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Profile Completion" value={`${teacher.profileCompletion}%`} icon={Percent} />
        <StatCard label="Profile Views" value={teacher.views} icon={Eye} />
        <StatCard label="Total Inquiries" value={inquiries.filter((i) => i.teacherId === teacher.id).length} icon={MessageSquare} />
        <StatCard
          label="Subscription Status"
          value={(teacher.subscription?.status || 'pending').replace(/^\w/, (c) => c.toUpperCase())}
          icon={BadgeCheck}
          hint="Annual listing plan"
        />
        <StatCard
          label="Subscription Expiry"
          value={formatDate(teacher.subscription?.expiresAt)}
          icon={CalendarDays}
        />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-navy">Recent Inquiries</h2>
          <Button to="/teacher/inquiries" variant="ghost" size="sm">
            View all
          </Button>
        </div>
        {myInquiries.length === 0 ? (
          <p className="text-sm text-muted">No inquiries yet.</p>
        ) : (
          <div className="space-y-3">
            {myInquiries.map((inq) => (
              <div key={inq.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface p-4">
                <div>
                  <p className="font-semibold text-navy">{inq.studentName}</p>
                  <p className="text-sm text-muted">{inq.subject}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted">{formatDate(inq.date)}</span>
                  <StatusBadge status={inq.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
