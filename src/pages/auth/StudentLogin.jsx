import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import AuthShell from '../../components/AuthShell'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'

export default function StudentLogin() {
  const { login } = useAppStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: 'sara.ali@email.com', password: 'demo123' })
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.email) next.email = 'Email is required'
    if (!form.password) next.password = 'Password is required'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    setTimeout(() => {
      const ok = login({ ...form, role: 'student' })
      setLoading(false)
      if (ok) navigate('/teachers')
    }, 450)
  }

  return (
    <AuthShell role="student" backTo="/login">
      <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">Student Login</p>
        <h1 className="mt-2 text-2xl font-extrabold text-navy">Welcome back</h1>
        <p className="mt-2 text-sm text-muted">Sign in to continue discovering teachers across Pakistan.</p>

        <form onSubmit={submit} className="mt-7 space-y-4">
          <FormInput
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            placeholder="you@email.com"
          />
          <div className="relative">
            <FormInput
              label="Password"
              type={show ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
              placeholder="Enter password"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-3 top-[38px] text-muted hover:text-primary"
              aria-label="Toggle password"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm text-muted">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary" defaultChecked />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-sm font-semibold text-primary">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in as Student'}
          </Button>
        </form>

        <div className="mt-5 rounded-xl bg-surface p-3 text-xs text-muted">
          Demo: use any email/password. Prefill is ready for quick preview.
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          No account?{' '}
          <Link to="/register/student" className="font-semibold text-primary">
            Create student account
          </Link>
        </p>
        <p className="mt-2 text-center text-sm text-muted">
          Teacher?{' '}
          <Link to="/login/teacher" className="font-semibold text-primary">
            Teacher login
          </Link>
          {' · '}
          <Link to="/login/admin" className="font-semibold text-primary">
            Admin
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
