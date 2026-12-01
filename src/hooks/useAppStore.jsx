import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { teachers as seedTeachers } from '../data/teachers'
import { inquiries as seedInquiries } from '../data/mockExtras'
import { categories as seedCategories } from '../data/categories'
import { locations as seedLocations } from '../data/locations'
import { payments as seedPayments } from '../data/mockExtras'
import { storage } from '../utils/storage'

const AppContext = createContext(null)

const defaultUser = {
  role: 'public',
  name: 'Guest',
  email: '',
  teacherId: null,
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => storage.get('user', defaultUser))
  const [teachers, setTeachers] = useState(() => {
    const saved = storage.get('teachers', null)
    if (!saved?.length) return seedTeachers
    // Keep user edits but refresh images from seed so theme photo updates apply
    const seedMap = Object.fromEntries(seedTeachers.map((t) => [t.id, t]))
    return saved.map((t) => ({
      ...t,
      image: seedMap[t.id]?.image || t.image,
    }))
  })
  const [inquiries, setInquiries] = useState(() => storage.get('inquiries', seedInquiries))
  const [categories, setCategories] = useState(() => storage.get('categories', seedCategories))
  const [locations, setLocations] = useState(() => storage.get('locations', seedLocations))
  const [payments, setPayments] = useState(() => storage.get('payments', seedPayments))
  const [toast, setToast] = useState(null)

  useEffect(() => storage.set('user', user), [user])
  useEffect(() => storage.set('teachers', teachers), [teachers])
  useEffect(() => storage.set('inquiries', inquiries), [inquiries])
  useEffect(() => storage.set('categories', categories), [categories])
  useEffect(() => storage.set('locations', locations), [locations])
  useEffect(() => storage.set('payments', payments), [payments])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 2800)
  }

  const switchRole = (role) => {
    if (role === 'public') {
      setUser({ ...defaultUser, role: 'public' })
      showToast('Switched to Public Website')
    } else if (role === 'teacher') {
      setUser({
        role: 'teacher',
        name: 'Ayesha Khan',
        email: 'ayesha.khan@email.com',
        teacherId: 't1',
      })
      showToast('Switched to Teacher Dashboard')
    } else if (role === 'admin') {
      setUser({
        role: 'admin',
        name: 'Portal Admin',
        email: 'admin@pakistanteachers.pk',
        teacherId: null,
      })
      showToast('Switched to Admin Dashboard')
    }
  }

  const login = ({ email, password, role }) => {
    if (!email || !password) {
      showToast('Please enter email and password', 'error')
      return false
    }

    const normalized = (email || '').toLowerCase()
    const resolvedRole =
      role ||
      (normalized.includes('admin')
        ? 'admin'
        : normalized.includes('teacher') || normalized.includes('ayesha')
          ? 'teacher'
          : 'student')

    if (resolvedRole === 'admin') {
      setUser({
        role: 'admin',
        name: 'Portal Admin',
        email,
        teacherId: null,
      })
      showToast('Admin logged in successfully')
    } else if (resolvedRole === 'teacher') {
      const matched = teachers.find((t) => t.email.toLowerCase() === normalized)
      setUser({
        role: 'teacher',
        name: matched?.name || 'Ayesha Khan',
        email,
        teacherId: matched?.id || 't1',
      })
      showToast('Teacher logged in successfully')
    } else {
      const niceName = email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
      setUser({
        role: 'student',
        name: niceName || 'Student',
        email,
        teacherId: null,
      })
      showToast('Student logged in successfully')
    }
    return true
  }

  const logout = () => {
    setUser(defaultUser)
    showToast('Logged out')
  }

  const updateTeacher = (id, patch) => {
    setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
    showToast('Profile updated')
  }

  const setTeacherStatus = (id, status) => {
    setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
    showToast(`Teacher ${status}`)
  }

  const addInquiry = (inquiry) => {
    const entry = {
      id: `inq${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'new',
      ...inquiry,
    }
    setInquiries((prev) => [entry, ...prev])
    showToast('Inquiry sent successfully')
  }

  const updateInquiryStatus = (id, status) => {
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)))
  }

  const subscribeTeacher = (teacherId) => {
    const activatedAt = new Date().toISOString().slice(0, 10)
    const expires = new Date()
    expires.setFullYear(expires.getFullYear() + 1)
    const expiresAt = expires.toISOString().slice(0, 10)
    setTeachers((prev) =>
      prev.map((t) =>
        t.id === teacherId
          ? {
              ...t,
              subscription: {
                plan: 'Annual',
                status: 'active',
                activatedAt,
                expiresAt,
                amount: 3000,
              },
            }
          : t
      )
    )
    setPayments((prev) => [
      {
        id: `pay${Date.now()}`,
        teacherId,
        teacherName: teachers.find((t) => t.id === teacherId)?.name || 'Teacher',
        amount: 3000,
        method: 'Demo Payment',
        status: 'paid',
        date: activatedAt,
        reference: `DM-${Math.floor(Math.random() * 900000 + 100000)}`,
      },
      ...prev,
    ])
    showToast('Subscription activated (demo)')
  }

  const addCategory = (category) => {
    setCategories((prev) => [...prev, { ...category, id: `cat${Date.now()}`, subjects: category.subjects || [] }])
    showToast('Category added')
  }

  const updateCategory = (id, patch) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
    showToast('Category updated')
  }

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id))
    showToast('Category deleted')
  }

  const addTeacherRegistration = (data) => {
    const id = `t${Date.now()}`
    const teacher = {
      id,
      status: 'pending',
      featured: false,
      views: 0,
      inquiries: 0,
      profileCompletion: 70,
      image: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=1E4FD6&color=fff&size=256&bold=true`,
      subscription: { plan: 'Annual', status: 'pending', activatedAt: null, expiresAt: null, amount: 3000 },
      education: data.education || [],
      professionalExperience: data.professionalExperience || [],
      teachingApproach: data.teachingApproach || 'Personalized lessons tailored to each student.',
      ...data,
    }
    setTeachers((prev) => [teacher, ...prev])
    setUser({ role: 'teacher', name: data.name, email: data.email, teacherId: id })
    showToast('Registration submitted for review')
    return id
  }

  const value = useMemo(
    () => ({
      user,
      teachers,
      inquiries,
      categories,
      locations,
      payments,
      toast,
      showToast,
      switchRole,
      login,
      logout,
      updateTeacher,
      setTeacherStatus,
      addInquiry,
      updateInquiryStatus,
      subscribeTeacher,
      addCategory,
      updateCategory,
      deleteCategory,
      addTeacherRegistration,
      setLocations,
    }),
    [user, teachers, inquiries, categories, locations, payments, toast]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppStore() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppStore must be used within AppProvider')
  return ctx
}
