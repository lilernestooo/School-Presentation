import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  BookOpen,
  Lightbulb,
  GraduationCap,
  CircleDot,
  ChevronLeft,
  ChevronRight,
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

export default function Sidebar({ onToggle }) {
  const [collapsed, setCollapsed] = useState(false)

  const handleToggle = () => {
    const next = !collapsed
    setCollapsed(next)
    if (onToggle) onToggle(next)
  }

  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="school-badge">
          <div className="badge-icon">
            <GraduationCap size={18} />
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div className="school-name">{SCHOOL_INFO.shortName}</div>
            <div className="school-id">ID: {SCHOOL_INFO.schoolId}</div>
          </div>
        </div>
        <button className="sidebar-toggle" onClick={handleToggle} title={collapsed ? 'Expand' : 'Collapse'}>
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === ROUTES.DASHBOARD}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            title={collapsed ? label : undefined}
          >
            <Icon size={16} />
            <span className="nav-link-label">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="school-year-badge">
          <CircleDot size={12} style={{ flexShrink: 0 }} />
          <span className="sy-label">SY {CURRENT_SY}</span>
        </div>
      </div>
    </aside>
  )
}