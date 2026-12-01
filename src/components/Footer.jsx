import { Link } from 'react-router-dom'
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy text-white">
      <div className="container-app grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
              <GraduationCap size={18} />
            </span>
            <span className="font-extrabold">Pakistan Teacher Portal</span>
          </div>
          <p className="text-sm leading-relaxed text-white/65">
            Pakistan&apos;s premium teacher discovery platform connecting learners with trusted educators across the country.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/90">Explore</h4>
          <ul className="space-y-2.5 text-sm text-white/65">
            <li><Link className="hover:text-white" to="/teachers">Find Teachers</Link></li>
            <li><Link className="hover:text-white" to="/categories">Categories</Link></li>
            <li><Link className="hover:text-white" to="/how-it-works">How It Works</Link></li>
            <li><Link className="hover:text-white" to="/subscription">Subscription</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/90">Account</h4>
          <ul className="space-y-2.5 text-sm text-white/65">
            <li><Link className="hover:text-white" to="/login">All Logins</Link></li>
            <li><Link className="hover:text-white" to="/login/teacher">Teacher Login</Link></li>
            <li><Link className="hover:text-white" to="/login/admin">Admin Login</Link></li>
            <li><Link className="hover:text-white" to="/register/teacher">Become a Teacher</Link></li>
            <li><Link className="hover:text-white" to="/register/student">Student Registration</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/90">Contact</h4>
          <ul className="space-y-3 text-sm text-white/65">
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 text-primary-light" />
              support@pakistanteachers.pk
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 text-primary-light" />
              +92 51 111 738 247
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-primary-light" />
              Blue Area, Islamabad, Pakistan
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Pakistan Teacher Portal. All rights reserved.</p>
          <p>Built for quality education discovery across Pakistan.</p>
        </div>
      </div>
    </footer>
  )
}
