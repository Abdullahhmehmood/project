import { useNavigate } from 'react-router-dom'
import { LayoutGrid, GraduationCap, Shield, LogIn } from 'lucide-react'
import { useAppStore } from '../hooks/useAppStore'
import { cn } from '../utils/helpers'

const roles = [
  { id: 'public', label: 'Public', icon: LayoutGrid, path: '/' },
  { id: 'teacher', label: 'Teacher', icon: GraduationCap, path: '/teacher' },
  { id: 'admin', label: 'Admin', icon: Shield, path: '/admin' },
]

export default function RoleSwitcher() {
  const { user, switchRole } = useAppStore()
  const navigate = useNavigate()
  const active =
    user.role === 'admin' ? 'admin' : user.role === 'teacher' ? 'teacher' : 'public'

  return (
    <div className="fixed bottom-4 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-slate-200 bg-white/95 p-1.5 shadow-xl backdrop-blur">
      <span className="hidden px-2 text-[10px] font-bold uppercase tracking-wider text-muted sm:inline">
        Demo
      </span>
      {roles.map((role) => {
        const Icon = role.icon
        const isActive = active === role.id
        return (
          <button
            key={role.id}
            type="button"
            onClick={() => {
              switchRole(role.id)
              navigate(role.path)
            }}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition',
              isActive ? 'bg-primary text-white shadow-sm' : 'text-muted hover:bg-surface hover:text-text'
            )}
          >
            <Icon size={14} />
            {role.label}
          </button>
        )
      })}
      <button
        type="button"
        onClick={() => navigate('/login')}
        className="ml-0.5 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-navy hover:bg-light-blue"
        title="Open login pages"
      >
        <LogIn size={14} />
        <span className="hidden sm:inline">Logins</span>
      </button>
    </div>
  )
}
