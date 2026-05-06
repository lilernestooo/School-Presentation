// src/pages/enrollment/EnrollmentTable.jsx
import { Table, Tag } from 'antd'

import EnrollmentTable       from '../../components/tables/EnrollmentTable'

import { useEnrollment }     from '../../hooks/useEnrollment'
import { formatPercent, formatSY } from '../../utils/formatters'

export default function EnrollmentTablePage() {
  const { data, current, loading, error } = useEnrollment()

  if (loading) return <div className="loading-state">Loading enrollment data…</div>
  if (error)   return <div className="error-state">Error: {error}</div>

  // ── Grade-level columns ──
  const gradeColumns = [
    {
      title: 'Grade Level',
      dataIndex: 'grade',
      key: 'grade',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      align: 'right',
      sorter: (a, b) => a.total - b.total,
    },
    {
      title: 'Male',
      dataIndex: 'male',
      key: 'male',
      align: 'right',
      render: (value) => <span style={{ color: '#6d28d9' }}>{value}</span>,
    },
    {
      title: 'Female',
      dataIndex: 'female',
      key: 'female',
      align: 'right',
      render: (value) => <span style={{ color: '#e11d48' }}>{value}</span>,
    },
    {
      title: '% of School',
      key: 'percent',
      align: 'right',
      render: (_, record) => {
        const percent = (record.total / current.total) * 100
        return <span className="table-badge neutral">{formatPercent(percent)}</span>
      },
    },
  ]

  return (
    <div className="page-wrapper">
      {/* ── Grade-Level Breakdown ── */}
      {current?.byGrade && (
        <div className="table-card" style={{ animationDelay: '0ms' }}>
          <div className="table-card-header">
            <h3 className="chart-title">
              Grade-Level Breakdown — {current.schoolYear}
            </h3>
            <p className="chart-sub">Enrollment per grade with gender split</p>
          </div>
          <Table
            columns={gradeColumns}
            dataSource={current.byGrade.map((g, i) => ({ ...g, key: g.grade || i }))}
            pagination={false}
            size="middle"
            bordered={false}
          />
        </div>
      )}

      {/* ── Enrollment by School Year ── */}
      <EnrollmentTable data={data} />
    </div>
  )
}