import { useAppStore } from '../../hooks/useAppStore'

export default function MyQualifications() {
  const { user, teachers } = useAppStore()
  const teacher = teachers.find((t) => t.id === user.teacherId) || teachers[0]

  if (!teacher) return null

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <h2 className="mb-4 text-lg font-bold text-navy">Education</h2>
        <div className="space-y-3">
          {teacher.education?.map((ed) => (
            <div key={`${ed.degree}-${ed.year}`} className="rounded-xl bg-surface p-4">
              <p className="font-semibold text-navy">{ed.degree}</p>
              <p className="text-sm text-muted">
                {ed.institution} · {ed.year}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <h2 className="mb-4 text-lg font-bold text-navy">Professional Experience</h2>
        <div className="space-y-3">
          {teacher.professionalExperience?.map((ex) => (
            <div key={`${ex.role}-${ex.place}`} className="rounded-xl bg-surface p-4">
              <p className="font-semibold text-navy">{ex.role}</p>
              <p className="text-sm text-muted">
                {ex.place} · {ex.years}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
