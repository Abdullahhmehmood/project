import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, GraduationCap, ChevronDown, Shield, Users, LogIn } from 'lucide-react'
import Button from './Button'
import { useAppStore } from '../hooks/useAppStore'
import { cn } from '../utils/helpers'

const links = [
  { to: '/', label: 'Home' },
  { to: '/teachers', label: 'Find Teachers' },
  { to: '/categories', label: 'Teaching Categories' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const { user, logout } = useAppStore()
  const navigate = useNavigate()
  const menuRef = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (!menuRef.current?.contains(e.target)) setLoginOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const linkClass = ({ isActive }) =>
    cn(
      'rounded-lg px-3 py-2 text-sm font-medium transition',
      isActive ? 'bg-light-blue text-primary' : 'text-text/80 hover:bg-surface hover:text-primary'
    )

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100/80 bg-white/90 backdrop-blur-md">
      <div className="container-app flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/30">
            <GraduationCap size={18} />
          </span>
          <span className="text-sm font-extrabold leading-tight text-navy sm:text-base">
            Pakistan Teacher
            <span className="block text-primary sm:inline sm:before:content-['_']">Portal</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user.role === 'teacher' ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/teacher')}>
                Dashboard
              </Button>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : user.role === 'admin' ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/admin')}>
                Admin Panel
              </Button>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : user.role === 'student' ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/teachers')}>
                Browse
              </Button>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <div className="relative" ref={menuRef}>
              <Button variant="ghost" size="sm" onClick={() => setLoginOpen((v) => !v)}>
                <LogIn size={16} />
                Login
                <ChevronDown size={14} className={cn('transition', loginOpen && 'rotate-180')} />
              </Button>
              {loginOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
                  <Link
                    to="/login/student"
                    onClick={() => setLoginOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-surface"
                  >
                    <Users size={16} className="text-sky-600" />
                    <span>
                      <span className="block font-semibold text-navy">Student / Parent</span>
                      <span className="text-xs text-muted">Browse & inquire</span>
                    </span>
                  </Link>
                  <Link
                    to="/login/teacher"
                    onClick={() => setLoginOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-surface"
                  >
                    <GraduationCap size={16} className="text-primary" />
                    <span>
                      <span className="block font-semibold text-navy">Teacher</span>
                      <span className="text-xs text-muted">Dashboard access</span>
                    </span>
                  </Link>
                  <Link
                    to="/login/admin"
                    onClick={() => setLoginOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-surface"
                  >
                    <Shield size={16} className="text-navy" />
                    <span>
                      <span className="block font-semibold text-navy">Admin</span>
                      <span className="text-xs text-muted">Portal management</span>
                    </span>
                  </Link>
                  <div className="mt-1 border-t border-slate-100 pt-1">
                    <Link
                      to="/login"
                      onClick={() => setLoginOpen(false)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-primary hover:bg-light-blue"
                    >
                      View all login options
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
          <Button to="/register/teacher" size="sm">Become a Teacher</Button>
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-navy hover:bg-surface lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="container-app flex flex-col gap-1 py-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2 space-y-2 border-t border-slate-100 pt-3">
              <p className="px-1 text-xs font-bold uppercase tracking-wider text-muted">Login</p>
              <Button
                to="/login/student"
                variant="outline"
                fullWidth
                className="justify-start"
                onClick={() => setOpen(false)}
              >
                <Users size={16} /> Student / Parent
              </Button>
              <Button
                to="/login/teacher"
                variant="outline"
                fullWidth
                className="justify-start"
                onClick={() => setOpen(false)}
              >
                <GraduationCap size={16} /> Teacher Login
              </Button>
              <Button
                to="/login/admin"
                variant="outline"
                fullWidth
                className="justify-start"
                onClick={() => setOpen(false)}
              >
                <Shield size={16} /> Admin Login
              </Button>
              <Button to="/register/teacher" fullWidth onClick={() => setOpen(false)}>
                Become a Teacher
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
