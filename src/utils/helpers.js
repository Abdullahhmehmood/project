import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const formatPKR = (amount) =>
  `PKR ${Number(amount).toLocaleString('en-PK')}`

export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export const experienceInRange = (years, range) => {
  if (!range) return true
  if (range === '1-3') return years >= 1 && years <= 3
  if (range === '3-5') return years > 3 && years <= 5
  if (range === '5-10') return years > 5 && years <= 10
  if (range === '10+') return years > 10
  return true
}

export const matchesSearch = (teacher, query) => {
  if (!query?.trim()) return true
  const q = query.toLowerCase()
  return (
    teacher.name.toLowerCase().includes(q) ||
    teacher.subjects.some((s) => s.toLowerCase().includes(q)) ||
    teacher.city.toLowerCase().includes(q) ||
    teacher.qualification.toLowerCase().includes(q) ||
    teacher.degree?.toLowerCase().includes(q)
  )
}

export const sortTeachers = (list, sortBy) => {
  const copy = [...list]
  switch (sortBy) {
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    case 'name-desc':
      return copy.sort((a, b) => b.name.localeCompare(a.name))
    case 'experience-desc':
      return copy.sort((a, b) => b.experience - a.experience)
    case 'experience-asc':
      return copy.sort((a, b) => a.experience - b.experience)
    case 'newest':
      return copy.reverse()
    default:
      return copy
  }
}

export const cn = (...inputs) => twMerge(clsx(inputs))
