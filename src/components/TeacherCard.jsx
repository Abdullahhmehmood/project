import { MapPin, Briefcase, GraduationCap, Star } from 'lucide-react'
import StatusBadge from './StatusBadge'
import Button from './Button'

export default function TeacherCard({ teacher }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100/80 bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className="relative h-44 overflow-hidden bg-navy">
        <img
          src={teacher.image}
          alt={teacher.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
        <div className="absolute left-3 top-3">
          <StatusBadge status={teacher.teachingMode} className="bg-white/95 shadow-sm" />
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div>
            <h3 className="truncate text-lg font-bold text-white drop-shadow">{teacher.name}</h3>
            <p className="truncate text-xs text-white/80">{teacher.qualification}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[11px] font-semibold text-white ring-1 ring-white/20 backdrop-blur">
            <Star size={12} className="fill-amber-300 text-amber-300" /> 4.9
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-3 flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={14} className="shrink-0 text-primary" />
          <span>
            {teacher.area}, {teacher.city}
          </span>
        </p>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {teacher.subjects.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-lg bg-light-blue px-2.5 py-1 text-xs font-semibold text-primary"
            >
              {s}
            </span>
          ))}
          {teacher.subjects.length > 3 && (
            <span className="rounded-lg bg-surface px-2.5 py-1 text-xs font-medium text-muted">
              +{teacher.subjects.length - 3}
            </span>
          )}
        </div>

        <div className="mb-5 flex items-center gap-3 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Briefcase size={14} className="text-accent" />
            {teacher.experience} yrs
          </span>
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap size={14} className="text-primary" />
            {teacher.qualification.split(' ')[0]}
          </span>
        </div>

        <div className="mt-auto">
          <Button
            to={`/teachers/${teacher.id}`}
            variant="outline"
            fullWidth
            className="group-hover:border-primary group-hover:bg-primary group-hover:text-white"
          >
            View Profile
          </Button>
        </div>
      </div>
    </article>
  )
}
