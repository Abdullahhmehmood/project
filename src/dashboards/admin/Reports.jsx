import { useAppStore } from '../../hooks/useAppStore'
import { students } from '../../data/mockExtras'
import { formatPKR } from '../../utils/helpers'

export default function AdminReports() {
  const { teachers, payments, inquiries } = useAppStore()
  const paid = payments.filter((p) => p.status === 'paid')
  const revenue = paid.reduce((s, p) => s + p.amount, 0)

  const rows = [
    { label: 'Teachers registered', value: teachers.length },
    { label: 'Approved teachers', value: teachers.filter((t) => t.status === 'approved').length },
    { label: 'Students registered', value: students.length },
    { label: 'Total inquiries', value: inquiries.length },
    { label: 'Successful payments', value: paid.length },
    { label: 'Gross revenue', value: formatPKR(revenue) },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((r) => (
        <div key={r.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
          <p className="text-sm text-muted">{r.label}</p>
          <p className="mt-2 text-2xl font-extrabold text-navy">{r.value}</p>
        </div>
      ))}
    </div>
  )
}
