import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, Search } from 'lucide-react'
import FilterSidebar from '../components/FilterSidebar'
import TeacherCard from '../components/TeacherCard'
import Pagination from '../components/Pagination'
import EmptyState from '../components/EmptyState'
import FormInput from '../components/FormInput'
import Button from '../components/Button'
import { useAppStore } from '../hooks/useAppStore'
import { experienceInRange, matchesSearch, sortTeachers } from '../utils/helpers'

const PAGE_SIZE = 6

const defaultFilters = {
  province: '',
  city: '',
  area: '',
  category: '',
  subject: '',
  experience: '',
  qualification: '',
  mode: '',
}

export default function FindTeachers() {
  const { teachers } = useAppStore()
  const [params] = useSearchParams()
  const [filters, setFilters] = useState({
    ...defaultFilters,
    province: params.get('province') || '',
    city: params.get('city') || '',
    category: params.get('category') || '',
    subject: params.get('subject') || '',
  })
  const [query, setQuery] = useState(params.get('subject') || '')
  const [sortBy, setSortBy] = useState('relevance')
  const [page, setPage] = useState(1)
  const [mobileFilters, setMobileFilters] = useState(false)

  const filtered = useMemo(() => {
    let list = teachers.filter((t) => t.status === 'approved')
    list = list.filter((t) => matchesSearch(t, query))
    if (filters.province) list = list.filter((t) => t.province === filters.province)
    if (filters.city) list = list.filter((t) => t.city === filters.city)
    if (filters.area) list = list.filter((t) => t.area === filters.area)
    if (filters.category) list = list.filter((t) => t.category === filters.category)
    if (filters.subject) {
      list = list.filter((t) =>
        t.subjects.some((s) => s.toLowerCase() === filters.subject.toLowerCase())
      )
    }
    if (filters.experience) list = list.filter((t) => experienceInRange(t.experience, filters.experience))
    if (filters.qualification) list = list.filter((t) => t.qualification === filters.qualification)
    if (filters.mode) {
      list = list.filter(
        (t) => t.teachingMode === filters.mode || t.teachingMode === 'Both' || filters.mode === 'Both'
      )
    }
    return sortTeachers(list, sortBy)
  }, [teachers, filters, query, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const reset = () => {
    setFilters(defaultFilters)
    setQuery('')
    setSortBy('relevance')
    setPage(1)
  }

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-100 bg-navy py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,79,214,0.45),transparent_50%)]" />
        <div className="container-app relative text-white">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Find Teachers</h1>
          <p className="mt-2 text-white/70">Browse verified educators across Pakistan.</p>
        </div>
      </section>
      <div className="container-app py-8 lg:py-10">

      <div className="flex flex-col gap-6 lg:flex-row">
        <FilterSidebar
          filters={filters}
          onChange={(f) => {
            setFilters(f)
            setPage(1)
          }}
          onReset={reset}
          mobileOpen={mobileFilters}
          onClose={() => setMobileFilters(false)}
        />

        <div className="min-w-0 flex-1 space-y-5">
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
            <div className="flex flex-col gap-3 md:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setPage(1)
                  }}
                  placeholder="Search by name, subject or city..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>
              <FormInput
                as="select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                containerClassName="md:w-52"
                options={[
                  { value: 'relevance', label: 'Sort: Relevance' },
                  { value: 'name-asc', label: 'Name A–Z' },
                  { value: 'name-desc', label: 'Name Z–A' },
                  { value: 'experience-desc', label: 'Most Experienced' },
                  { value: 'experience-asc', label: 'Least Experienced' },
                ]}
              />
              <Button variant="outline" className="lg:hidden" onClick={() => setMobileFilters(true)}>
                <Filter size={16} /> Filters
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              <span className="font-bold text-navy">{filtered.length}</span> teachers found
            </p>
          </div>

          {pageItems.length === 0 ? (
            <EmptyState
              title="No teachers match your search"
              description="Try clearing filters or searching a different subject or city."
              actionLabel="Reset Filters"
              onAction={reset}
            />
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((t) => (
                  <TeacherCard key={t.id} teacher={t} />
                ))}
              </div>
              <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
            </>
          )}
        </div>
      </div>
      </div>
    </div>
  )
}
