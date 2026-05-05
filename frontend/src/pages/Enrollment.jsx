// src/pages/Enrollment.jsx
import { Users, TrendingUp, User } from 'lucide-react'
import StatCard from '../components/StatCard'
import EnrollmentTrendChart from '../components/charts/EnrollmentTrendChart'
import EnrollmentTable from '../components/tables/EnrollmentTable'
import { useEnrollment } from '../hooks/useEnrollment'
import { totalGrowth, yoyChange, femaleShare } from '../utils/calculations'
import { formatPercent } from '../utils/formatters'

export default function Enrollment() {
  const { data, trend, current, loading, error } = useEnrollment()

  if (loading) return <div className="loading-state">Loading enrollment data…</div>
  if (error)   return <div className="error-state">Error: {error}</div>

  const growth  = totalGrowth(data)
  const yoy     = yoyChange(data)
  const fShare  = femaleShare(current?.female, current?.total)

  return (
    <div className="page-wrapper">
      <div className="stats-grid">
        <StatCard
          color="blue"
          icon={<Users size={18} />}
          label="Current Enrollment"
          value={current?.total ?? '—'}
          delta={yoy?.absolute}
          deltaLabel="vs last SY"
          delay={0}
        />
        <StatCard
          color="green"
          icon={<TrendingUp size={18} />}
          label="5-Year Growth"
          value={`+${growth?.absolute ?? '—'}`}
          sub={`${formatPercent(growth?.percent)} overall increase`}
          delay={80}
        />
        <StatCard
          color="violet"
          icon={<User size={18} />}
          label="Male Enrolled"
          value={current?.male ?? '—'}
          sub={`${formatPercent(100 - fShare)} of total`}
          delay={160}
        />
        <StatCard
          color="rose"
          icon={<User size={18} />}
          label="Female Enrolled"
          value={current?.female ?? '—'}
          sub={`${formatPercent(fShare)} of total`}
          delay={240}
        />
      </div>

      <EnrollmentTrendChart data={trend} />

      {/* Grade-level breakdown for current year */}
      {current?.byGrade && (
        <div className="table-card" style={{ animationDelay: '200ms' }}>
          <div className="table-card-header">
            <h3 className="chart-title">Grade-Level Breakdown — {current.schoolYear}</h3>
            <p className="chart-sub">Enrollment per grade with gender split</p>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Grade Level</th>
                  <th className="text-right">Total</th>
                  <th className="text-right">Male</th>
                  <th className="text-right">Female</th>
                  <th className="text-right">% of School</th>
                </tr>
              </thead>
              <tbody>
                {current.byGrade.map((g) => (
                  <tr key={g.grade}>
                    <td className="sy-cell">{g.grade}</td>
                    <td className="text-right font-bold">{g.total}</td>
                    <td className="text-right text-violet">{g.male}</td>
                    <td className="text-right text-rose">{g.female}</td>
                    <td className="text-right">
                      <span className="table-badge neutral">
                        {formatPercent((g.total / current.total) * 100)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <EnrollmentTable data={data} />
    </div>
  )
}