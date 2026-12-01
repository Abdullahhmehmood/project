import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react'
import AuthShell from '../../components/AuthShell'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'

export default function AdminLogin() {
  const { login } = useAppStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: 'admin@pakistanteachers.pk', password: 'admin123' })
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.email) next.email = 'Email is required'
    if (!form.password) next.password = 'Password is required'
    if (form.email && !form.email.includes('admin')) {
      next.email = 'Use an admin email (demo: admin@pakistanteachers.pk)'
    }
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    setTimeout(() => {
      const ok = login({ ...form, role: 'admin' })
      setLoading(false)
      if (ok) navigate('/admin')
    }, 450)
  }

  return (
    <AuthShell role="admin" backTo="/login">
      <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-8">
        <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-navy/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy">
          <ShieldCheck size={14} className="text-primary" />
          Admin Login
        </div>
        <h1 className="mt-3 text-2xl font-extrabold text-navy">Secure admin access</h1>
        <p className="mt-2 text-sm text-muted">
          Sign in to approve teachers, review payments and manage the portal.
        </p>

        <form onSubmit={submit} className="mt-7 space-y-4">
          <FormInput
            label="Admin Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            placeholder="admin@pakistanteachers.pk"
          />
          <div className="relative">
            <FormInput
              label="Password"
              type={show ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
              placeholder="Enter admin password"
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

          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
            Restricted area. Demo credentials are prefilled for frontend preview only.
          </div>

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Verifying...' : 'Sign in to Admin Panel'}
          </Button>
        </form>

        <button
          type="button"
          onClick={() => {
            login({ email: 'admin@pakistanteachers.pk', password: 'admin123', role: 'admin' })
            navigate('/admin')
          }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-navy/20 bg-surface px-4 py-3 text-sm font-semibold text-navy transition hover:bg-light-blue"
        >
          <Sparkles size={16} className="text-primary" />
          Quick demo admin login
        </button>

        <p className="mt-6 text-center text-sm text-muted">
          Not an admin?{' '}
          <Link to="/login/teacher" className="font-semibold text-primary">
            Teacher login
          </Link>
          {' · '}
          <Link to="/login/student" className="font-semibold text-primary">
            Student login
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
