import StatusBadge from '../../components/StatusBadge'
import { students } from '../../data/mockExtras'
import { formatDate } from '../../utils/helpers'

export default function AdminStudents() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-card">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-slate-100 bg-surface text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">City</th>
            <th className="px-4 py-3 font-semibold">Joined</th>
            <th className="px-4 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="border-b border-slate-50 last:border-0">
              <td className="px-4 py-3 font-semibold text-navy">{s.name}</td>
              <td className="px-4 py-3 text-muted">{s.email}</td>
              <td className="px-4 py-3 text-muted">{s.city}</td>
              <td className="px-4 py-3 text-muted">{formatDate(s.joined)}</td>
              <td className="px-4 py-3">
                <StatusBadge status={s.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
