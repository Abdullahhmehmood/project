import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/AuthShell'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'
import { provinces, getCities } from '../../data/locations'

export default function StudentRegister() {
  const { login, showToast } = useAppStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    province: '',
    city: '',
    password: '',
    confirm: '',
  })
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name) next.name = 'Name is required'
    if (!form.email) next.email = 'Email is required'
    if (!form.password || form.password.length < 6) next.password = 'Min 6 characters'
    if (form.password !== form.confirm) next.confirm = 'Passwords do not match'
    setErrors(next)
    if (Object.keys(next).length) return

    showToast('Student account created (demo)')
    login({ email: form.email, password: form.password, role: 'student' })
    navigate('/teachers')
  }

  return (
    <AuthShell role="student" backTo="/login/student">
      <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy">Student Registration</h1>
        <p className="mt-2 text-sm text-muted">Create a free account to explore teachers and send inquiries.</p>

        <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2">
          <FormInput
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            containerClassName="sm:col-span-2"
          />
          <FormInput
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <FormInput
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <FormInput
            as="select"
            label="Province"
            value={form.province}
            onChange={(e) => setForm({ ...form, province: e.target.value, city: '' })}
            options={[{ value: '', label: 'Select' }, ...provinces.map((p) => ({ value: p, label: p }))]}
          />
          <FormInput
            as="select"
            label="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            options={[
              { value: '', label: 'Select' },
              ...getCities(form.province).map((c) => ({ value: c, label: c })),
            ]}
          />
          <FormInput
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />
          <FormInput
            label="Confirm Password"
            type="password"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            error={errors.confirm}
          />
          <div className="sm:col-span-2">
            <Button type="submit" fullWidth>
              Create Student Account
            </Button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login/student" className="font-semibold text-primary">
            Student login
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
