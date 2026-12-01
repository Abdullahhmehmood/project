import StatusBadge from '../../components/StatusBadge'
import { useAppStore } from '../../hooks/useAppStore'
import { formatDate, formatPKR } from '../../utils/helpers'

export default function AdminSubscriptions() {
  const { teachers } = useAppStore()

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-card">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-slate-100 bg-surface text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-3 font-semibold">Teacher</th>
            <th className="px-4 py-3 font-semibold">Plan</th>
            <th className="px-4 py-3 font-semibold">Amount</th>
            <th className="px-4 py-3 font-semibold">Activated</th>
            <th className="px-4 py-3 font-semibold">Expires</th>
            <th className="px-4 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.id} className="border-b border-slate-50 last:border-0">
              <td className="px-4 py-3 font-semibold text-navy">{t.name}</td>
              <td className="px-4 py-3 text-muted">{t.subscription?.plan || 'Annual'}</td>
              <td className="px-4 py-3 text-muted">{formatPKR(t.subscription?.amount || 3000)}</td>
              <td className="px-4 py-3 text-muted">{formatDate(t.subscription?.activatedAt)}</td>
              <td className="px-4 py-3 text-muted">{formatDate(t.subscription?.expiresAt)}</td>
              <td className="px-4 py-3">
                <StatusBadge status={t.subscription?.status || 'pending'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
