import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  User,
  Pencil,
  BookOpen,
  Award,
  CreditCard,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
} from 'lucide-react'
import DashboardSidebar from '../components/DashboardSidebar'
import DashboardNavbar from '../components/DashboardNavbar'
import { useAppStore } from '../hooks/useAppStore'

const items = [
  { to: '/teacher', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/teacher/profile', label: 'My Profile', icon: User },
  { to: '/teacher/edit-profile', label: 'Edit Profile', icon: Pencil },
  { to: '/teacher/subjects', label: 'My Subjects', icon: BookOpen },
  { to: '/teacher/qualifications', label: 'My Qualifications', icon: Award },
  { to: '/teacher/subscription', label: 'Subscription', icon: CreditCard },
  { to: '/teacher/inquiries', label: 'Inquiries', icon: MessageSquare },
  { to: '/teacher/notifications', label: 'Notifications', icon: Bell },
  { to: '/teacher/settings', label: 'Settings', icon: Settings },
]

const titles = {
  '/teacher': 'Overview',
  '/teacher/profile': 'My Profile',
  '/teacher/edit-profile': 'Edit Profile',
  '/teacher/subjects': 'My Subjects',
  '/teacher/qualifications': 'My Qualifications',
  '/teacher/subscription': 'Subscription',
  '/teacher/inquiries': 'Inquiries',
  '/teacher/notifications': 'Notifications',
  '/teacher/settings': 'Settings',
}

export default function TeacherLayout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAppStore()

  return (
    <div className="flex min-h-screen bg-surface">
      <DashboardSidebar
        title="Teacher Dashboard"
        items={items}
        open={open}
        onClose={() => setOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardNavbar
          title={titles[location.pathname] || 'Teacher Dashboard'}
          onMenu={() => setOpen(true)}
        />
        <div className="flex-1 p-4 pb-24 md:p-6">
          <Outlet />
          <div className="mt-4 lg:hidden">
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/')
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-muted"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
