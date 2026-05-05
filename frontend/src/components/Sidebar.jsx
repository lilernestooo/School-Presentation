// src/components/common/Sidebar.jsx
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  BookOpen,
  Lightbulb,
  GraduationCap,
  CircleDot,
} from 'lucide-react'
import { ROUTES } from './../constants/routes'
import { SCHOOL_INFO, CURRENT_SY } from './../constants/schoolInfo'

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD,       label: 'Dashboard',       icon: LayoutDashboard },
  { to: ROUTES.ENROLLMENT,      label: 'Enrollment',      icon: Users },
  { to: ROUTES.PERFORMANCE,     label: 'Performance',     icon: TrendingUp },
  { to: ROUTES.RESOURCES,       label: 'Resources',       icon: BookOpen },
  { to: ROUTES.RECOMMENDATIONS, label: 'Recommendations', icon: Lightbulb },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="school-badge">
          <div className="badge-icon">
            <GraduationCap size={18} color="#fff" />
          </div>
          <div>
            <div className="school-name">{SCHOOL_INFO.shortName}</div>
            <div className="school-id">ID: {SCHOOL_INFO.schoolId}</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === ROUTES.DASHBOARD}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="school-year-badge">
          <CircleDot size={12} />
          <span>SY {CURRENT_SY}</span>
        </div>
      </div>
    </aside>
  )
}