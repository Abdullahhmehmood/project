import {
  GraduationCap,
  Users,
  CreditCard,
  UserCheck,
  AlertTriangle,
  Wallet,
} from 'lucide-react'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import { useAppStore } from '../../hooks/useAppStore'
import { students } from '../../data/mockExtras'
import { formatDate, formatPKR } from '../../utils/helpers'

export default function AdminDashboard() {
  const { teachers, payments } = useAppStore()

  const totalTeachers = teachers.length
  const totalStudents = students.length
  const activeSubs = teachers.filter((t) => t.subscription?.status === 'active').length
  const pending = teachers.filter((t) => t.status === 'pending').length
  const expired = teachers.filter((t) => t.subscription?.status === 'expired').length
  const revenue = payments.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amount, 0)

  const recentTeachers = [...teachers].slice(0, 5)
  const recentPayments = payments.slice(0, 5)
  const pendingList = teachers.filter((t) => t.status === 'pending')

  const chartData = [
    { label: 'Jan', value: 45 },
    { label: 'Feb', value: 62 },
    { label: 'Mar', value: 78 },
    { label: 'Apr', value: 70 },
    { label: 'May', value: 88 },
    { label: 'Jun', value: 95 },
    { label: 'Jul', value: 110 },
    { label: 'Aug', value: 102 },
    { label: 'Sep', value: 120 },
    { label: 'Oct', value: 135 },
    { label: 'Nov', value: 148 },
  ]
  const max = Math.max(...chartData.map((d) => d.value))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total Teachers" value={totalTeachers} icon={GraduationCap} />
        <StatCard label="Total Students" value={totalStudents} icon={Users} />
        <StatCard label="Active Subscriptions" value={activeSubs} icon={CreditCard} />
        <StatCard label="Pending Approvals" value={pending} icon={UserCheck} />
        <StatCard label="Expired Subscriptions" value={expired} icon={AlertTriangle} />
        <StatCard label="Total Revenue" value={formatPKR(revenue)} icon={Wallet} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="mb-4 text-lg font-bold text-navy">Registration Analytics</h2>
          <div className="flex h-48 items-end gap-2">
            {chartData.map((d) => (
              <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-primary to-primary-light"
                  style={{ height: `${(d.value / max) * 100}%` }}
                  title={`${d.value}`}
                />
                <span className="text-[10px] font-medium text-muted">{d.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="mb-4 text-lg font-bold text-navy">Subscription Statistics</h2>
          <div className="space-y-4">
            {[
              { label: 'Active', value: activeSubs, color: 'bg-emerald-500' },
              { label: 'Pending', value: teachers.filter((t) => t.subscription?.status === 'pending').length, color: 'bg-amber-500' },
              { label: 'Expired', value: expired, color: 'bg-orange-500' },
            ].map((row) => (
              <div key={row.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-text">{row.label}</span>
                  <span className="text-muted">{row.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${row.color}`}
                    style={{ width: `${totalTeachers ? (row.value / totalTeachers) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card lg:col-span-1">
          <h2 className="mb-4 text-lg font-bold text-navy">Pending Approvals</h2>
          <div className="space-y-3">
            {pendingList.length === 0 && <p className="text-sm text-muted">No pending teachers.</p>}
            {pendingList.map((t) => (
              <div key={t.id} className="flex items-center gap-3 rounded-xl bg-surface p-3">
                <img src={t.image} alt="" className="h-10 w-10 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-navy">{t.name}</p>
                  <p className="truncate text-xs text-muted">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="mb-4 text-lg font-bold text-navy">Recent Registrations</h2>
          <div className="space-y-3">
            {recentTeachers.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-muted">{t.city}</p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h2 className="mb-4 text-lg font-bold text-navy">Recent Payments</h2>
          <div className="space-y-3">
            {recentPayments.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-navy">{p.teacherName}</p>
                  <p className="text-xs text-muted">
                    {formatPKR(p.amount)} · {formatDate(p.date)}
                  </p>
                </div>
                <StatusBadge status={p.status} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
