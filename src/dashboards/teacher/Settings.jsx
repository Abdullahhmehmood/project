import { useState } from 'react'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'

export default function TeacherSettings() {
  const { user, showToast } = useAppStore()
  const [email, setEmail] = useState(user.email || '')
  const [notify, setNotify] = useState(true)

  return (
    <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold text-navy">Settings</h2>
      <FormInput label="Account Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label className="flex items-center gap-3 text-sm text-text">
        <input
          type="checkbox"
          checked={notify}
          onChange={(e) => setNotify(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
        />
        Email me when I receive new inquiries
      </label>
      <Button
        onClick={() => showToast('Settings saved (demo)')}
      >
        Save Settings
      </Button>
    </div>
  )
}
