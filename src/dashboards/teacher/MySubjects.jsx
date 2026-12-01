import { useState } from 'react'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'
import { allSubjects } from '../../data/categories'
import { cn } from '../../utils/helpers'

export default function MySubjects() {
  const { user, teachers, updateTeacher } = useAppStore()
  const teacher = teachers.find((t) => t.id === user.teacherId) || teachers[0]
  const [selected, setSelected] = useState(teacher?.subjects || [])

  if (!teacher) return null

  const toggle = (s) => {
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <h2 className="mb-4 text-lg font-bold text-navy">My Subjects</h2>
      <div className="flex flex-wrap gap-2">
        {allSubjects.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => toggle(s)}
            className={cn(
              'rounded-xl px-3 py-1.5 text-sm font-medium ring-1 transition',
              selected.includes(s)
                ? 'bg-primary text-white ring-primary'
                : 'bg-white text-text ring-slate-200 hover:bg-light-blue'
            )}
          >
            {s}
          </button>
        ))}
      </div>
      <Button className="mt-6" onClick={() => updateTeacher(teacher.id, { subjects: selected })}>
        Save Subjects
      </Button>
    </div>
  )
}
