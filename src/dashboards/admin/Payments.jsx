import StatusBadge from '../../components/StatusBadge'
import { useAppStore } from '../../hooks/useAppStore'
import { formatDate, formatPKR } from '../../utils/helpers'

export default function AdminPayments() {
  const { payments } = useAppStore()

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-card">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-slate-100 bg-surface text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-3 font-semibold">Reference</th>
            <th className="px-4 py-3 font-semibold">Teacher</th>
            <th className="px-4 py-3 font-semibold">Amount</th>
            <th className="px-4 py-3 font-semibold">Method</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id} className="border-b border-slate-50 last:border-0">
              <td className="px-4 py-3 font-mono text-xs text-muted">{p.reference}</td>
              <td className="px-4 py-3 font-semibold text-navy">{p.teacherName}</td>
              <td className="px-4 py-3 text-muted">{formatPKR(p.amount)}</td>
              <td className="px-4 py-3 text-muted">{p.method}</td>
              <td className="px-4 py-3 text-muted">{formatDate(p.date)}</td>
              <td className="px-4 py-3">
                <StatusBadge status={p.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
