import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  UserCheck,
  GraduationCap,
  CreditCard,
  Wallet,
  FolderTree,
  BookMarked,
  MapPinned,
  BarChart3,
  Settings,
} from 'lucide-react'
import DashboardSidebar from '../components/DashboardSidebar'
import DashboardNavbar from '../components/DashboardNavbar'

const items = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/teachers', label: 'Teachers', icon: GraduationCap },
  { to: '/admin/pending', label: 'Pending Approvals', icon: UserCheck },
  { to: '/admin/students', label: 'Students', icon: Users },
  { to: '/admin/subscriptions', label: 'Subscriptions', icon: CreditCard },
  { to: '/admin/payments', label: 'Payments', icon: Wallet },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/subjects', label: 'Subjects', icon: BookMarked },
  { to: '/admin/locations', label: 'Locations', icon: MapPinned },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

const titles = {
  '/admin': 'Admin Dashboard',
  '/admin/teachers': 'Teachers',
  '/admin/pending': 'Pending Approvals',
  '/admin/students': 'Students',
  '/admin/subscriptions': 'Subscriptions',
  '/admin/payments': 'Payments',
  '/admin/categories': 'Categories',
  '/admin/subjects': 'Subjects',
  '/admin/locations': 'Locations',
  '/admin/reports': 'Reports',
  '/admin/settings': 'Settings',
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="flex min-h-screen bg-surface">
      <DashboardSidebar
        title="Admin Panel"
        items={items}
        open={open}
        onClose={() => setOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardNavbar
          title={titles[location.pathname] || 'Admin'}
          onMenu={() => setOpen(true)}
        />
        <div className="flex-1 p-4 pb-24 md:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
