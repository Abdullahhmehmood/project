import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import StatusBadge from '../../components/StatusBadge'
import Button from '../../components/Button'
import FormInput from '../../components/FormInput'
import { useAppStore } from '../../hooks/useAppStore'

export default function AdminTeachers() {
  const { teachers, setTeacherStatus } = useAppStore()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')

  const list = useMemo(() => {
    return teachers.filter((t) => {
      const q = query.toLowerCase()
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q)
      const matchesStatus = !status || t.status === status
      return matchesQuery && matchesStatus
    })
  }, [teachers, query, status])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-card md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search teachers..."
            className="h-11 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
        <FormInput
          as="select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          containerClassName="md:w-48"
          options={[
            { value: '', label: 'All statuses' },
            { value: 'approved', label: 'Approved' },
            { value: 'pending', label: 'Pending' },
            { value: 'suspended', label: 'Suspended' },
            { value: 'rejected', label: 'Rejected' },
          ]}
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-card">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-surface text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Teacher</th>
              <th className="px-4 py-3 font-semibold">Location</th>
              <th className="px-4 py-3 font-semibold">Mode</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((t) => (
              <tr key={t.id} className="border-b border-slate-50 last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={t.image} alt="" className="h-10 w-10 rounded-xl object-cover" />
                    <div>
                      <p className="font-semibold text-navy">{t.name}</p>
                      <p className="text-xs text-muted">{t.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">
                  {t.city}, {t.province}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={t.teachingMode} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={t.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {t.status !== 'approved' && (
                      <Button size="sm" onClick={() => setTeacherStatus(t.id, 'approved')}>
                        Approve
                      </Button>
                    )}
                    {t.status !== 'rejected' && (
                      <Button size="sm" variant="soft" onClick={() => setTeacherStatus(t.id, 'rejected')}>
                        Reject
                      </Button>
                    )}
                    {t.status !== 'suspended' && (
                      <Button size="sm" variant="danger" onClick={() => setTeacherStatus(t.id, 'suspended')}>
                        Suspend
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
