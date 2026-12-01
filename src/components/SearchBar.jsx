import { Search } from 'lucide-react'
import FormInput from './FormInput'
import Button from './Button'
import { provinces, getCities } from '../data/locations'
import { allSubjects } from '../data/categories'

export default function SearchBar({
  values,
  onChange,
  onSearch,
  compact = false,
  className = '',
}) {
  const cities = getCities(values.province)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(values)
      }}
      className={`rounded-2xl border border-slate-100 bg-white p-3 shadow-card sm:p-4 ${className}`}
    >
      <div
        className={`grid gap-3 ${
          compact
            ? 'md:grid-cols-[1fr_auto]'
            : 'md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]'
        }`}
      >
        <FormInput
          label={!compact ? 'Subject or Skill' : undefined}
          placeholder="Subject or skill"
          value={values.subject || ''}
          onChange={(e) => onChange({ ...values, subject: e.target.value })}
          list="subject-suggestions"
        />
        <datalist id="subject-suggestions">
          {allSubjects.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>

        {!compact && (
          <>
            <FormInput
              as="select"
              label="Province"
              value={values.province || ''}
              onChange={(e) =>
                onChange({ ...values, province: e.target.value, city: '' })
              }
              options={[{ value: '', label: 'All Provinces' }, ...provinces.map((p) => ({ value: p, label: p }))]}
            />
            <FormInput
              as="select"
              label="City"
              value={values.city || ''}
              onChange={(e) => onChange({ ...values, city: e.target.value })}
              options={[
                { value: '', label: values.province ? 'All Cities' : 'Select province first' },
                ...cities.map((c) => ({ value: c, label: c })),
              ]}
            />
          </>
        )}

        <div className={!compact ? 'flex items-end' : ''}>
          <Button type="submit" fullWidth className="lg:min-w-[170px] lg:w-auto">
            <Search size={18} />
            Search Teachers
          </Button>
        </div>
      </div>
    </form>
  )
}
