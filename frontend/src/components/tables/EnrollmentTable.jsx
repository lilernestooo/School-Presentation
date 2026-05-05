// src/components/tables/EnrollmentTable.jsx
import { formatSY } from '../../utils/formatters'

export default function EnrollmentTable({ data }) {
  return (
    <div className="table-card">
      <div className="table-card-header">
        <h3 className="chart-title">Enrollment by School Year</h3>
        <p className="chart-sub">Breakdown by total, male & female</p>
      </div>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>School Year</th>
              <th className="text-right">Total</th>
              <th className="text-right">Male</th>
              <th className="text-right">Female</th>
              <th className="text-right">YoY Change</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => {
              const prev   = data[i - 1]
              const change = prev ? row.total - prev.total : null
              return (
                <tr key={row.schoolYear}>
                  <td className="sy-cell">{formatSY(row.schoolYear)}</td>
                  <td className="text-right font-bold">{row.total}</td>
                  <td className="text-right text-violet">{row.male}</td>
                  <td className="text-right text-rose">{row.female}</td>
                  <td className="text-right">
                    {change !== null ? (
                      <span className={`table-badge ${change >= 0 ? 'up' : 'down'}`}>
                        {change >= 0 ? '+' : ''}{change}
                      </span>
                    ) : '—'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}