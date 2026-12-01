import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'
import { provinces, getCities, getAreas } from '../../data/locations'
import { categories, qualifications, teachingModes, allSubjects } from '../../data/categories'
import { subscriptionPlan } from '../../data/mockExtras'
import { formatPKR, cn } from '../../utils/helpers'

const steps = [
  'Personal Information',
  'Educational Qualifications',
  'Teaching Experience',
  'Subjects and Skills',
  'Location and Teaching Mode',
  'Profile Image and Documents',
  'Subscription Preview',
]

const initial = {
  name: '',
  email: '',
  phone: '',
  password: '',
  qualification: '',
  degree: '',
  institution: '',
  gradYear: '',
  experience: '',
  previousRole: '',
  previousPlace: '',
  teachingApproach: '',
  category: '',
  subjects: [],
  province: '',
  city: '',
  area: '',
  teachingMode: 'Both',
  imageNote: '',
  docsNote: '',
}

export default function TeacherRegister() {
  const { addTeacherRegistration } = useAppStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const set = (patch) => setForm((f) => ({ ...f, ...patch }))

  const validateStep = () => {
    const e = {}
    if (step === 0) {
      if (!form.name.trim()) e.name = 'Required'
      if (!form.email.trim()) e.email = 'Required'
      if (!form.phone.trim()) e.phone = 'Required'
      if (!form.password || form.password.length < 6) e.password = 'Min 6 characters'
    }
    if (step === 1) {
      if (!form.qualification) e.qualification = 'Required'
      if (!form.degree.trim()) e.degree = 'Required'
      if (!form.institution.trim()) e.institution = 'Required'
    }
    if (step === 2) {
      if (!form.experience) e.experience = 'Required'
      if (!form.teachingApproach.trim()) e.teachingApproach = 'Required'
    }
    if (step === 3) {
      if (!form.category) e.category = 'Required'
      if (!form.subjects.length) e.subjects = 'Select at least one subject'
    }
    if (step === 4) {
      if (!form.province) e.province = 'Required'
      if (!form.city) e.city = 'Required'
      if (!form.teachingMode) e.teachingMode = 'Required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validateStep()) return
    setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  const back = () => setStep((s) => Math.max(s - 1, 0))

  const toggleSubject = (subject) => {
    set({
      subjects: form.subjects.includes(subject)
        ? form.subjects.filter((s) => s !== subject)
        : [...form.subjects, subject],
    })
  }

  const finish = () => {
    if (!validateStep()) return
    const id = addTeacherRegistration({
      name: form.name,
      email: form.email,
      phone: form.phone,
      qualification: form.qualification,
      degree: `${form.degree}, ${form.institution}`,
      experience: Number(form.experience) || 1,
      category: form.category,
      subjects: form.subjects,
      province: form.province,
      city: form.city,
      area: form.area || getAreas(form.province, form.city)[0] || '',
      teachingMode: form.teachingMode,
      about: `${form.name} is a dedicated educator specializing in ${form.subjects.join(', ')}.`,
      education: [
        {
          degree: form.degree,
          institution: form.institution,
          year: form.gradYear || 'N/A',
        },
      ],
      professionalExperience: form.previousRole
        ? [
            {
              role: form.previousRole,
              place: form.previousPlace || 'Independent',
              years: 'Recent',
            },
          ]
        : [],
      teachingApproach: form.teachingApproach,
    })
    navigate('/teacher')
    return id
  }

  const categorySubjects =
    categories.find((c) => c.id === form.category)?.subjects || allSubjects.slice(0, 12)

  return (
    <div className="container-app py-10 lg:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-navy">Teacher Registration</h1>
          <p className="mt-2 text-muted">Complete all steps to submit your professional profile.</p>
        </div>

        {/* Progress */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex min-w-[640px] items-center gap-2">
            {steps.map((label, i) => (
              <div key={label} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold',
                    i < step
                      ? 'bg-emerald-500 text-white'
                      : i === step
                        ? 'bg-primary text-white'
                        : 'bg-slate-200 text-muted'
                  )}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className={cn('text-[10px] font-medium text-center', i === step ? 'text-primary' : 'text-muted')}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
          <h2 className="mb-6 text-lg font-bold text-navy">
            Step {step + 1}: {steps[step]}
          </h2>

          {step === 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="Full Name" value={form.name} onChange={(e) => set({ name: e.target.value })} error={errors.name} containerClassName="sm:col-span-2" />
              <FormInput label="Email" type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} error={errors.email} />
              <FormInput label="Phone" value={form.phone} onChange={(e) => set({ phone: e.target.value })} error={errors.phone} />
              <FormInput label="Password" type="password" value={form.password} onChange={(e) => set({ password: e.target.value })} error={errors.password} containerClassName="sm:col-span-2" />
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput
                as="select"
                label="Highest Qualification"
                value={form.qualification}
                onChange={(e) => set({ qualification: e.target.value })}
                error={errors.qualification}
                options={[{ value: '', label: 'Select' }, ...qualifications.map((q) => ({ value: q, label: q }))]}
                containerClassName="sm:col-span-2"
              />
              <FormInput label="Degree / Certificate" value={form.degree} onChange={(e) => set({ degree: e.target.value })} error={errors.degree} />
              <FormInput label="Institution" value={form.institution} onChange={(e) => set({ institution: e.target.value })} error={errors.institution} />
              <FormInput label="Graduation Year" value={form.gradYear} onChange={(e) => set({ gradYear: e.target.value })} containerClassName="sm:col-span-2" />
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4">
              <FormInput label="Years of Experience" type="number" min="0" value={form.experience} onChange={(e) => set({ experience: e.target.value })} error={errors.experience} />
              <FormInput label="Previous Role" value={form.previousRole} onChange={(e) => set({ previousRole: e.target.value })} />
              <FormInput label="Organization / Place" value={form.previousPlace} onChange={(e) => set({ previousPlace: e.target.value })} />
              <FormInput as="textarea" label="Teaching Approach" value={form.teachingApproach} onChange={(e) => set({ teachingApproach: e.target.value })} error={errors.teachingApproach} />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <FormInput
                as="select"
                label="Teaching Field"
                value={form.category}
                onChange={(e) => set({ category: e.target.value, subjects: [] })}
                error={errors.category}
                options={[{ value: '', label: 'Select' }, ...categories.map((c) => ({ value: c.id, label: c.name }))]}
              />
              <div>
                <p className="mb-2 text-sm font-medium text-text">Subjects / Skills</p>
                <div className="flex flex-wrap gap-2">
                  {categorySubjects.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSubject(s)}
                      className={cn(
                        'rounded-xl px-3 py-1.5 text-sm font-medium ring-1 transition',
                        form.subjects.includes(s)
                          ? 'bg-primary text-white ring-primary'
                          : 'bg-white text-text ring-slate-200 hover:bg-light-blue'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {errors.subjects && <p className="mt-2 text-xs font-medium text-red-600">{errors.subjects}</p>}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput
                as="select"
                label="Province"
                value={form.province}
                onChange={(e) => set({ province: e.target.value, city: '', area: '' })}
                error={errors.province}
                options={[{ value: '', label: 'Select' }, ...provinces.map((p) => ({ value: p, label: p }))]}
              />
              <FormInput
                as="select"
                label="City"
                value={form.city}
                onChange={(e) => set({ city: e.target.value, area: '' })}
                error={errors.city}
                options={[{ value: '', label: 'Select' }, ...getCities(form.province).map((c) => ({ value: c, label: c }))]}
              />
              <FormInput
                as="select"
                label="Area"
                value={form.area}
                onChange={(e) => set({ area: e.target.value })}
                options={[{ value: '', label: 'Select' }, ...getAreas(form.province, form.city).map((a) => ({ value: a, label: a }))]}
              />
              <FormInput
                as="select"
                label="Teaching Mode"
                value={form.teachingMode}
                onChange={(e) => set({ teachingMode: e.target.value })}
                error={errors.teachingMode}
                options={teachingModes.map((m) => ({ value: m, label: m }))}
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <FormInput
                label="Profile Image Note"
                placeholder="Demo: image upload simulated"
                value={form.imageNote}
                onChange={(e) => set({ imageNote: e.target.value })}
              />
              <FormInput
                as="textarea"
                label="Documents"
                placeholder="List certificates you would upload (CNIC, degree, experience letter)"
                value={form.docsNote}
                onChange={(e) => set({ docsNote: e.target.value })}
              />
              <div className="rounded-xl bg-light-blue p-4 text-sm text-primary">
                File uploads are simulated in this frontend demo. A professional avatar will be generated for your profile.
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-light-blue to-white p-6">
                <h3 className="text-xl font-bold text-navy">{subscriptionPlan.name}</h3>
                <p className="mt-2 text-3xl font-extrabold text-primary">
                  {formatPKR(subscriptionPlan.price)}
                  <span className="text-base font-medium text-muted"> / Year</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-text">
                  {subscriptionPlan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check size={16} className="text-primary" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-muted">
                Submitting your registration will create a pending teacher profile. You can activate subscription from your dashboard.
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <Button variant="soft" onClick={back} disabled={step === 0}>
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={next}>Continue</Button>
            ) : (
              <Button onClick={finish}>Submit Registration</Button>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-primary">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
