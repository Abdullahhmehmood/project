import { useAppStore } from '../../hooks/useAppStore'
import StatusBadge from '../../components/StatusBadge'
import Button from '../../components/Button'

export default function MyProfile() {
  const { user, teachers } = useAppStore()
  const teacher = teachers.find((t) => t.id === user.teacherId) || teachers[0]

  if (!teacher) return null

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-start gap-5">
          <img src={teacher.image} alt={teacher.name} className="h-24 w-24 rounded-2xl object-cover" />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-extrabold text-navy">{teacher.name}</h2>
              <StatusBadge status={teacher.status} />
              <StatusBadge status={teacher.teachingMode} />
            </div>
            <p className="mt-1 text-sm text-muted">{teacher.degree}</p>
            <p className="mt-1 text-sm text-muted">
              {teacher.area}, {teacher.city}, {teacher.province}
            </p>
            <Button to="/teacher/edit-profile" size="sm" className="mt-4">
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <h3 className="font-bold text-navy">About</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{teacher.about}</p>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <h3 className="mb-3 font-bold text-navy">Subjects</h3>
        <div className="flex flex-wrap gap-2">
          {teacher.subjects.map((s) => (
            <span key={s} className="rounded-lg bg-light-blue px-3 py-1 text-sm font-medium text-primary">
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
