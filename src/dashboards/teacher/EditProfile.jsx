import { useState } from 'react'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'
import { provinces, getCities, getAreas } from '../../data/locations'
import { qualifications, teachingModes } from '../../data/categories'

export default function EditProfile() {
  const { user, teachers, updateTeacher } = useAppStore()
  const teacher = teachers.find((t) => t.id === user.teacherId) || teachers[0]
  const [form, setForm] = useState({
    name: teacher?.name || '',
    phone: teacher?.phone || '',
    qualification: teacher?.qualification || '',
    experience: teacher?.experience || 1,
    about: teacher?.about || '',
    teachingApproach: teacher?.teachingApproach || '',
    province: teacher?.province || '',
    city: teacher?.city || '',
    area: teacher?.area || '',
    teachingMode: teacher?.teachingMode || 'Both',
  })

  if (!teacher) return null

  const save = (e) => {
    e.preventDefault()
    updateTeacher(teacher.id, {
      ...form,
      experience: Number(form.experience),
    })
  }

  return (
    <form onSubmit={save} className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold text-navy">Edit Profile</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <FormInput label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <FormInput
          as="select"
          label="Qualification"
          value={form.qualification}
          onChange={(e) => setForm({ ...form, qualification: e.target.value })}
          options={qualifications.map((q) => ({ value: q, label: q }))}
        />
        <FormInput
          label="Experience (years)"
          type="number"
          value={form.experience}
          onChange={(e) => setForm({ ...form, experience: e.target.value })}
        />
        <FormInput
          as="select"
          label="Province"
          value={form.province}
          onChange={(e) => setForm({ ...form, province: e.target.value, city: '', area: '' })}
          options={provinces.map((p) => ({ value: p, label: p }))}
        />
        <FormInput
          as="select"
          label="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value, area: '' })}
          options={getCities(form.province).map((c) => ({ value: c, label: c }))}
        />
        <FormInput
          as="select"
          label="Area"
          value={form.area}
          onChange={(e) => setForm({ ...form, area: e.target.value })}
          options={getAreas(form.province, form.city).map((a) => ({ value: a, label: a }))}
        />
        <FormInput
          as="select"
          label="Teaching Mode"
          value={form.teachingMode}
          onChange={(e) => setForm({ ...form, teachingMode: e.target.value })}
          options={teachingModes.map((m) => ({ value: m, label: m }))}
        />
        <FormInput
          as="textarea"
          label="About"
          value={form.about}
          onChange={(e) => setForm({ ...form, about: e.target.value })}
          containerClassName="sm:col-span-2"
        />
        <FormInput
          as="textarea"
          label="Teaching Approach"
          value={form.teachingApproach}
          onChange={(e) => setForm({ ...form, teachingApproach: e.target.value })}
          containerClassName="sm:col-span-2"
        />
      </div>
      <Button type="submit">Save Changes</Button>
    </form>
  )
}
