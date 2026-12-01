import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useAppStore } from './hooks/useAppStore'
import Toast from './components/Toast'
import RoleSwitcher from './components/RoleSwitcher'

import PublicLayout from './layouts/PublicLayout'
import TeacherLayout from './layouts/TeacherLayout'
import AdminLayout from './layouts/AdminLayout'

import Home from './pages/Home'
import FindTeachers from './pages/FindTeachers'
import TeacherProfile from './pages/TeacherProfile'
import Categories from './pages/Categories'
import HowItWorks from './pages/HowItWorks'
import About from './pages/About'
import Subscription from './pages/Subscription'
import Login from './pages/auth/Login'
import StudentLogin from './pages/auth/StudentLogin'
import TeacherLogin from './pages/auth/TeacherLogin'
import AdminLogin from './pages/auth/AdminLogin'
import ForgotPassword from './pages/auth/ForgotPassword'
import StudentRegister from './pages/auth/StudentRegister'
import TeacherRegister from './pages/auth/TeacherRegister'

import TeacherOverview from './dashboards/teacher/Overview'
import MyProfile from './dashboards/teacher/MyProfile'
import EditProfile from './dashboards/teacher/EditProfile'
import MySubjects from './dashboards/teacher/MySubjects'
import MyQualifications from './dashboards/teacher/MyQualifications'
import TeacherSubscription from './dashboards/teacher/Subscription'
import TeacherInquiries from './dashboards/teacher/Inquiries'
import TeacherNotifications from './dashboards/teacher/Notifications'
import TeacherSettings from './dashboards/teacher/Settings'

import AdminDashboard from './dashboards/admin/Dashboard'
import AdminTeachers from './dashboards/admin/Teachers'
import PendingApprovals from './dashboards/admin/PendingApprovals'
import AdminStudents from './dashboards/admin/Students'
import AdminSubscriptions from './dashboards/admin/Subscriptions'
import AdminPayments from './dashboards/admin/Payments'
import AdminCategories from './dashboards/admin/Categories'
import AdminSubjects from './dashboards/admin/Subjects'
import AdminLocations from './dashboards/admin/Locations'
import AdminReports from './dashboards/admin/Reports'
import AdminSettings from './dashboards/admin/Settings'

function AppRoutes() {
  const { toast } = useAppStore()

  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/teachers" element={<FindTeachers />} />
          <Route path="/teachers/:id" element={<TeacherProfile />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/student" element={<StudentLogin />} />
          <Route path="/login/teacher" element={<TeacherLogin />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/register/student" element={<StudentRegister />} />
          <Route path="/register/teacher" element={<TeacherRegister />} />
        </Route>

        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<TeacherOverview />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="edit-profile" element={<EditProfile />} />
          <Route path="subjects" element={<MySubjects />} />
          <Route path="qualifications" element={<MyQualifications />} />
          <Route path="subscription" element={<TeacherSubscription />} />
          <Route path="inquiries" element={<TeacherInquiries />} />
          <Route path="notifications" element={<TeacherNotifications />} />
          <Route path="settings" element={<TeacherSettings />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="teachers" element={<AdminTeachers />} />
          <Route path="pending" element={<PendingApprovals />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="subscriptions" element={<AdminSubscriptions />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="subjects" element={<AdminSubjects />} />
          <Route path="locations" element={<AdminLocations />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <RoleSwitcher />
      <Toast toast={toast} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  )
}
