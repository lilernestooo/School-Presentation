// src/pages/enrollment/EnrollmentTablePage.jsx
import { useState }        from 'react'
import { Table }           from 'antd'
import { PlusCircle, Info } from 'lucide-react'

import EnrollmentTable     from '../../components/tables/EnrollmentTable'
import EnrollmentEditModal from './EnrollmentEditModal'
import EnrollmentAddModal  from './EnrollmentAddModal'

import { useEnrollment }           from '../../hooks/useEnrollment'
import { formatPercent }           from '../../utils/formatters'

export default function EnrollmentTablePage() {
  const { data, current, loading, error } = useEnrollment()

  const [editRecord, setEditRecord] = useState(null)
  const [addOpen,    setAddOpen]    = useState(false)

  // ── Local grade rows state (seeded from hook) ──────────────
  const [gradeRows, setGradeRows] = useState(null)

  // Seed once current loads
  const rows = gradeRows ?? current?.byGrade ?? []

  if (loading) return <div className="loading-state">Loading enrollment data…</div>
  if (error)   return <div className="error-state">Error: {error}</div>

  // ── Handlers ────────────────────────────────────────────────
  const handleSave = (updated) => {
    setGradeRows(prev =>
      (prev ?? current?.byGrade ?? []).map(r =>
        r.grade === updated.grade ? { ...r, ...updated } : r
      )
    )
    setEditRecord(null)
  }

  const handleDelete = (record) => {
    setGradeRows(prev =>
      (prev ?? current?.byGrade ?? []).filter(r => r.grade !== record.grade)
    )
    setEditRecord(null)
  }

  const handleAdd = (newRow) => {
    setGradeRows(prev => [...(prev ?? current?.byGrade ?? []), newRow])
    setAddOpen(false)
  }

  // ── Derived total for % of School ───────────────────────────
  const schoolTotal = rows.reduce((sum, r) => sum + Number(r.total ?? 0), 0)

  // ── Grade-level columns ──────────────────────────────────────
  const gradeColumns = [
    {
      title:     'Grade Level',
      dataIndex: 'grade',
      key:       'grade',
      width:     160,
      render: (text) => <span className="font-bold">{text}</span>,
    },
    {
      title:     'Total',
      dataIndex: 'total',
      key:       'total',
      align:     'right',
      width:     100,
      sorter:    (a, b) => a.total - b.total,
      render: (value) => (
        <span className="font-bold">{Number(value).toLocaleString()}</span>
      ),
    },
    {
      title:     'Male',
      dataIndex: 'male',
      key:       'male',
      align:     'right',
      width:     100,
      render: (value) => (
        <span style={{ color: '#6d28d9', fontWeight: 500 }}>
          {Number(value).toLocaleString()}
        </span>
      ),
    },
    {
      title:     'Female',
      dataIndex: 'female',
      key:       'female',
      align:     'right',
      width:     100,
      render: (value) => (
        <span style={{ color: '#e11d48', fontWeight: 500 }}>
          {Number(value).toLocaleString()}
        </span>
      ),
    },
    {
      title:  '% of School',
      key:    'percent',
      align:  'center',
      width:  120,
      render: (_, record) => {
        const percent = schoolTotal ? (record.total / schoolTotal) * 100 : 0
        return <span className="table-badge neutral">{formatPercent(percent)}</span>
      },
    },
    {
      title:  'Action',
      key:    'action',
      align:  'center',
      width:  80,
      render: (_, record) => (
        <button
          onClick={() => setEditRecord(record)}
          title="View / Edit record"
          className="tbl-action-btn"
        >
          <Info size={14} />
        </button>
      ),
    },
  ]

  return (
    <div className="page-wrapper">

      {/* ── Grade-Level Breakdown ── */}
      {current?.byGrade && (
        <div className="table-card" style={{ animationDelay: '0ms' }}>
          <div className="table-card-header table-card-header--row">
            <div>
              <h3 className="chart-title">
                Grade-Level Breakdown — {current.schoolYear}
              </h3>
              <p className="chart-sub">Enrollment per grade with gender split</p>
            </div>
            <button className="btn-add" onClick={() => setAddOpen(true)}>
              <PlusCircle size={14} />
              Add Record
            </button>
          </div>

          <Table
            columns={gradeColumns}
            dataSource={rows.map((g, i) => ({ ...g, key: g.grade || i }))}
            pagination={false}
            size="middle"
            bordered={false}
          />
        </div>
      )}

      {/* ── Enrollment by School Year ── */}
      <EnrollmentTable data={data} />

      {/* ── Modals ── */}
      {editRecord && (
        <EnrollmentEditModal
          record={editRecord}
          total={schoolTotal}
          onClose={() => setEditRecord(null)}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
      {addOpen && (
        <EnrollmentAddModal
          schoolYear={current?.schoolYear}
          onClose={() => setAddOpen(false)}
          onAdd={handleAdd}
        />
      )}

    </div>
  )
}