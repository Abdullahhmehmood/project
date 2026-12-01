import { X } from 'lucide-react'
import FormInput from './FormInput'
import Button from './Button'
import { provinces, getCities, getAreas } from '../data/locations'
import { categories, qualifications, experienceRanges, teachingModes } from '../data/categories'

export default function FilterSidebar({ filters, onChange, onReset, mobileOpen, onClose }) {
  const cities = getCities(filters.province)
  const areas = getAreas(filters.province, filters.city)
  const selectedCategory = categories.find((c) => c.id === filters.category)
  const subjects = selectedCategory?.subjects || []

  const content = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-navy">Filters</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Reset
          </button>
          {onClose && (
            <button type="button" className="rounded-lg p-1 lg:hidden" onClick={onClose}>
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <FormInput
        as="select"
        label="Province"
        value={filters.province}
        onChange={(e) =>
          onChange({ ...filters, province: e.target.value, city: '', area: '' })
        }
        options={[{ value: '', label: 'All' }, ...provinces.map((p) => ({ value: p, label: p }))]}
      />

      <FormInput
        as="select"
        label="City"
        value={filters.city}
        onChange={(e) => onChange({ ...filters, city: e.target.value, area: '' })}
        options={[{ value: '', label: 'All' }, ...cities.map((c) => ({ value: c, label: c }))]}
      />

      <FormInput
        as="select"
        label="Area"
        value={filters.area}
        onChange={(e) => onChange({ ...filters, area: e.target.value })}
        options={[{ value: '', label: 'All' }, ...areas.map((a) => ({ value: a, label: a }))]}
      />

      <FormInput
        as="select"
        label="Teaching Field"
        value={filters.category}
        onChange={(e) => onChange({ ...filters, category: e.target.value, subject: '' })}
        options={[
          { value: '', label: 'All' },
          ...categories.map((c) => ({ value: c.id, label: c.name })),
        ]}
      />

      <FormInput
        as="select"
        label="Subject / Skill"
        value={filters.subject}
        onChange={(e) => onChange({ ...filters, subject: e.target.value })}
        options={[
          { value: '', label: 'All' },
          ...subjects.map((s) => ({ value: s, label: s })),
        ]}
      />

      <FormInput
        as="select"
        label="Experience"
        value={filters.experience}
        onChange={(e) => onChange({ ...filters, experience: e.target.value })}
        options={experienceRanges}
      />

      <FormInput
        as="select"
        label="Qualification"
        value={filters.qualification}
        onChange={(e) => onChange({ ...filters, qualification: e.target.value })}
        options={[
          { value: '', label: 'All' },
          ...qualifications.map((q) => ({ value: q, label: q })),
        ]}
      />

      <FormInput
        as="select"
        label="Teaching Mode"
        value={filters.mode}
        onChange={(e) => onChange({ ...filters, mode: e.target.value })}
        options={[
          { value: '', label: 'All' },
          ...teachingModes.map((m) => ({ value: m, label: m })),
        ]}
      />

      <Button fullWidth className="lg:hidden" onClick={onClose}>
        Apply Filters
      </Button>
    </div>
  )

  return (
    <>
      <aside className="hidden w-72 shrink-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-card lg:block">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy/40" onClick={onClose} />
          <div className="absolute left-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-xl">
            {content}
          </div>
        </div>
      )}
    </>
  )
}
