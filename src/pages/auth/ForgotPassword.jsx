import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthShell from '../../components/AuthShell'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'

export default function ForgotPassword() {
  const { showToast } = useAppStore()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('student')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email) return
    setSent(true)
    showToast('Password reset link sent (demo)')
  }

  return (
    <AuthShell role="hub" backTo="/login">
      <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy">Reset password</h1>
        <p className="mt-2 text-sm text-muted">
          Enter your account email and we&apos;ll send a reset link (frontend demo).
        </p>

        {sent ? (
          <div className="mt-8 rounded-2xl bg-light-blue p-5 text-sm text-primary">
            If an account exists for <strong>{email}</strong> ({role}), a reset link has been queued.
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to={`/login/${role}`} className="font-semibold underline">
                Back to {role} login
              </Link>
              <Link to="/login" className="font-semibold underline">
                All logins
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <FormInput
              as="select"
              label="Account type"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              options={[
                { value: 'student', label: 'Student / Parent' },
                { value: 'teacher', label: 'Teacher' },
                { value: 'admin', label: 'Admin' },
              ]}
            />
            <FormInput
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@email.com"
            />
            <Button type="submit" fullWidth>
              Send Reset Link
            </Button>
          </form>
        )}
      </div>
    </AuthShell>
  )
}
