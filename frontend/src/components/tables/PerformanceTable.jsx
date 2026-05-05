// src/components/tables/PerformanceTable.jsx
import { formatSY, formatPercent } from '../../utils/formatters'
import { retentionRate, dropoutRate } from '../../utils/calculations'

export default function PerformanceTable({ data }) {
  return (
    <div className="table-card">
      <div className="table-card-header">
        <h3 className="chart-title">Performance Summary by Year</h3>
        <p className="chart-sub">Promoted, repeaters, dropouts & rates</p>
      </div>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>School Year</th>
              <th className="text-right">Enrolled</th>
              <th className="text-right">Promoted</th>
              <th className="text-right">Repeaters</th>
              <th className="text-right">Dropouts</th>
              <th className="text-right">Retention Rate</th>
              <th className="text-right">Dropout Rate</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => {
              const retention = retentionRate(row.promoted, row.enrolled)
              const dropout   = dropoutRate(row.dropouts, row.enrolled)
              return (
                <tr key={row.schoolYear}>
                  <td className="sy-cell">{formatSY(row.schoolYear)}</td>
                  <td className="text-right font-bold">{row.enrolled}</td>
                  <td className="text-right text-emerald">{row.promoted ?? '—'}</td>
                  <td className="text-right">
                    <span className="table-badge neutral">{row.repeaters}</span>
                  </td>
                  <td className="text-right">
                    <span className="table-badge down">{row.dropouts}</span>
                  </td>
                  <td className="text-right">
                    {retention ? (
                      <span className={`table-badge ${retention >= 95 ? 'up' : 'neutral'}`}>
                        {formatPercent(retention)}
                      </span>
                    ) : '—'}
                  </td>
                  <td className="text-right">
                    {dropout ? (
                      <span className={`table-badge ${dropout <= 2 ? 'up' : 'down'}`}>
                        {formatPercent(dropout, 2)}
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