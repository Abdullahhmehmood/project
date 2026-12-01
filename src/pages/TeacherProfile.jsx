import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Monitor,
  ArrowLeft,
  BookOpen,
} from 'lucide-react'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import FormInput from '../components/FormInput'
import EmptyState from '../components/EmptyState'
import { useAppStore } from '../hooks/useAppStore'

export default function TeacherProfile() {
  const { id } = useParams()
  const { teachers, addInquiry } = useAppStore()
  const teacher = teachers.find((t) => t.id === id)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    studentName: '',
    studentEmail: '',
    studentPhone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})

  if (!teacher || teacher.status !== 'approved') {
    return (
      <div className="container-app py-16">
        <EmptyState
          title="Teacher not found"
          description="This profile is unavailable or pending approval."
          actionLabel="Browse Teachers"
          onAction={() => (window.location.href = '/teachers')}
        />
      </div>
    )
  }

  const validate = () => {
    const e = {}
    if (!form.studentName.trim()) e.studentName = 'Name is required'
    if (!form.studentEmail.trim()) e.studentEmail = 'Email is required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    addInquiry({
      teacherId: teacher.id,
      ...form,
      subject: form.subject || teacher.subjects[0],
    })
    setOpen(false)
    setForm({ studentName: '', studentEmail: '', studentPhone: '', subject: '', message: '' })
  }

  return (
    <div className="container-app py-8 lg:py-10">
      <Link to="/teachers" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft size={16} /> Back to teachers
      </Link>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="h-fit overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card lg:sticky lg:top-24">
          <div className="relative h-56 bg-navy">
            <img
              src={teacher.image}
              alt={teacher.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <StatusBadge status={teacher.teachingMode} className="bg-white/95" />
            </div>
          </div>
          <div className="p-6">
          <h1 className="text-center text-2xl font-extrabold text-navy">{teacher.name}</h1>
          <p className="mt-1 text-center text-sm text-muted">{teacher.degree}</p>

          <ul className="mt-6 space-y-3 text-sm text-text">
            <li className="flex items-center gap-2">
              <GraduationCap size={16} className="text-primary" />
              {teacher.qualification}
            </li>
            <li className="flex items-center gap-2">
              <Briefcase size={16} className="text-primary" />
              {teacher.experience} years experience
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              {teacher.area}, {teacher.city}, {teacher.province}
            </li>
            <li className="flex items-center gap-2">
              <Monitor size={16} className="text-primary" />
              {teacher.teachingMode} teaching
            </li>
          </ul>

          <Button fullWidth className="mt-6" onClick={() => setOpen(true)}>
            Contact / Send Inquiry
          </Button>
          </div>
        </aside>

        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
            <h2 className="text-lg font-bold text-navy">About the Teacher</h2>
            <p className="mt-3 leading-relaxed text-muted">{teacher.about}</p>
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-navy">
              <BookOpen size={18} className="text-primary" /> Subjects and Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {teacher.subjects.map((s) => (
                <span key={s} className="rounded-xl bg-light-blue px-3 py-1.5 text-sm font-medium text-primary">
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
            <h2 className="mb-4 text-lg font-bold text-navy">Education</h2>
            <div className="space-y-4">
              {teacher.education?.map((ed) => (
                <div key={`${ed.degree}-${ed.year}`} className="rounded-xl bg-surface p-4">
                  <p className="font-semibold text-navy">{ed.degree}</p>
                  <p className="text-sm text-muted">
                    {ed.institution} · {ed.year}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
            <h2 className="mb-4 text-lg font-bold text-navy">Professional Experience</h2>
            <div className="space-y-4">
              {teacher.professionalExperience?.map((ex) => (
                <div key={`${ex.role}-${ex.place}`} className="rounded-xl bg-surface p-4">
                  <p className="font-semibold text-navy">{ex.role}</p>
                  <p className="text-sm text-muted">
                    {ex.place} · {ex.years}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
            <h2 className="mb-3 text-lg font-bold text-navy">Teaching Approach</h2>
            <p className="leading-relaxed text-muted">{teacher.teachingApproach}</p>
          </section>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Send Inquiry" size="md">
        <form onSubmit={submit} className="space-y-4">
          <FormInput
            label="Your Name"
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            error={errors.studentName}
          />
          <FormInput
            label="Email"
            type="email"
            value={form.studentEmail}
            onChange={(e) => setForm({ ...form, studentEmail: e.target.value })}
            error={errors.studentEmail}
          />
          <FormInput
            label="Phone"
            value={form.studentPhone}
            onChange={(e) => setForm({ ...form, studentPhone: e.target.value })}
          />
          <FormInput
            as="select"
            label="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            options={[{ value: '', label: 'Select subject' }, ...teacher.subjects.map((s) => ({ value: s, label: s }))]}
          />
          <FormInput
            as="textarea"
            label="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            error={errors.message}
            placeholder="Share your learning goals and preferred schedule..."
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="soft" type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Send Inquiry</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
