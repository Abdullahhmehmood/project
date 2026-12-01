import { Bell, Menu, LogOut } from 'lucide-react'
import { useAppStore } from '../hooks/useAppStore'
import Button from './Button'

export default function DashboardNavbar({ title, onMenu }) {
  const { user, logout } = useAppStore()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-xl p-2 text-navy hover:bg-surface lg:hidden"
          onClick={onMenu}
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-base font-bold text-navy md:text-lg">{title}</h1>
          <p className="text-xs text-muted">Welcome back, {user.name}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="relative rounded-xl p-2 text-muted hover:bg-surface hover:text-primary"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
        </button>
        <Button variant="ghost" size="sm" onClick={logout} className="hidden sm:inline-flex">
          <LogOut size={16} />
          Logout
        </Button>
      </div>
    </header>
  )
}
