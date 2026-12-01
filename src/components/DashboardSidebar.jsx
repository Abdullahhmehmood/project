import { NavLink } from 'react-router-dom'
import { GraduationCap, X } from 'lucide-react'
import { cn } from '../utils/helpers'

export default function DashboardSidebar({ title, items, open, onClose }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-navy/40 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-100 bg-white transition-transform duration-300 lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <GraduationCap size={18} />
            </span>
            <div>
              <p className="text-sm font-extrabold text-navy">PTP</p>
              <p className="text-[11px] font-medium text-muted">{title}</p>
            </div>
          </div>
          <button type="button" className="rounded-lg p-1.5 lg:hidden" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                    isActive
                      ? 'bg-primary text-white shadow-sm shadow-primary/25'
                      : 'text-text/75 hover:bg-light-blue hover:text-primary'
                  )
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
