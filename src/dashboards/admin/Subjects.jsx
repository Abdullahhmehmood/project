import { useAppStore } from '../../hooks/useAppStore'

export default function AdminSubjects() {
  const { categories } = useAppStore()

  return (
    <div className="space-y-4">
      {categories.map((cat) => (
        <section key={cat.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
          <h3 className="font-bold text-navy">{cat.name}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {(cat.subjects || []).map((s) => (
              <span key={s} className="rounded-lg bg-light-blue px-3 py-1.5 text-sm font-medium text-primary">
                {s}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
