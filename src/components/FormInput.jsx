import { cn } from '../utils/helpers'

export default function FormInput({
  label,
  error,
  as = 'input',
  className = '',
  containerClassName = '',
  options = [],
  ...props
}) {
  const base =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-text placeholder:text-muted/80 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15'

  return (
    <label className={cn('block space-y-1.5', containerClassName)}>
      {label && <span className="text-sm font-medium text-text">{label}</span>}
      {as === 'select' ? (
        <select className={cn(base, className)} {...props}>
          {options.map((opt) =>
            typeof opt === 'string' ? (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ) : (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            )
          )}
        </select>
      ) : as === 'textarea' ? (
        <textarea className={cn(base, 'min-h-[110px] resize-y', className)} {...props} />
      ) : (
        <input className={cn(base, className)} {...props} />
      )}
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </label>
  )
}
