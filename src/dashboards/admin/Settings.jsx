import { useState } from 'react'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'

export default function AdminSettings() {
  const { showToast } = useAppStore()
  const [form, setForm] = useState({
    siteName: 'Pakistan Teacher Portal',
    supportEmail: 'support@pakistanteachers.pk',
    annualFee: '3000',
    autoApprove: false,
  })

  return (
    <form
      className="mx-auto max-w-xl space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-card"
      onSubmit={(e) => {
        e.preventDefault()
        showToast('Admin settings saved (demo)')
      }}
    >
      <h2 className="text-lg font-bold text-navy">Platform Settings</h2>
      <FormInput label="Site Name" value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} />
      <FormInput label="Support Email" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} />
      <FormInput label="Annual Listing Fee (PKR)" value={form.annualFee} onChange={(e) => setForm({ ...form, annualFee: e.target.value })} />
      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.autoApprove}
          onChange={(e) => setForm({ ...form, autoApprove: e.target.checked })}
          className="h-4 w-4 rounded border-slate-300 text-primary"
        />
        Auto-approve teacher registrations
      </label>
      <Button type="submit">Save Settings</Button>
    </form>
  )
}
