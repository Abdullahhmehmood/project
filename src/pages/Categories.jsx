import { Link } from 'react-router-dom'
import { BookOpen, Laptop, Languages, Palette, Briefcase, HeartPulse, ArrowRight } from 'lucide-react'
import { useAppStore } from '../hooks/useAppStore'
import { categoryImages, siteImages } from '../data/images'

const iconMap = { BookOpen, Laptop, Languages, Palette, Briefcase, HeartPulse }

export default function Categories() {
  const { categories } = useAppStore()

  return (
    <div>
      <section className="relative overflow-hidden py-16">
        <img src={siteImages.classroom} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="container-app relative text-white">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Teaching Categories</h1>
          <p className="mt-3 max-w-2xl text-white/75">
            Explore subjects and skills taught by educators across Pakistan.
          </p>
        </div>
      </section>

      <div className="container-app py-10 lg:py-14">
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || BookOpen
            const img = categoryImages[cat.imageKey || cat.id]
            return (
              <div
                key={cat.id}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition hover:shadow-card-hover"
              >
                <div className="relative h-44">
                  <img src={img} alt={cat.name} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow">
                    <Icon size={20} />
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-navy">{cat.name}</h2>
                  <p className="mt-2 text-sm text-muted">{cat.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(cat.subjects || []).slice(0, 6).map((s) => (
                      <span key={s} className="rounded-lg bg-light-blue px-2.5 py-1 text-xs font-medium text-primary">
                        {s}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/teachers?category=${cat.id}`}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                  >
                    Find teachers <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
