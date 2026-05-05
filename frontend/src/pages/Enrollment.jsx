// src/pages/Enrollment.jsx
import { Users, TrendingUp, User } from "lucide-react";
import { Table } from "antd";

import StatCard from "../components/StatCard";
import EnrollmentTrendChart from "../components/charts/EnrollmentTrendChart";
import EnrollmentTable from "../components/tables/EnrollmentTable";

import { useEnrollment } from "../hooks/useEnrollment";
import {
  totalGrowth,
  yoyChange,
  femaleShare,
} from "../utils/calculations";
import { formatPercent } from "../utils/formatters";

export default function Enrollment() {
  const { data, trend, current, loading, error } = useEnrollment();

  if (loading)
    return <div className="loading-state">Loading enrollment data…</div>;
  if (error) return <div className="error-state">Error: {error}</div>;

  const growth = totalGrowth(data);
  const yoy = yoyChange(data);
  const fShare = femaleShare(current?.female, current?.total);

  // ─────────────────────────────
  // GRADE LEVEL TABLE COLUMNS
  // ─────────────────────────────
  const gradeColumns = [
    {
      title: "Grade Level",
      dataIndex: "grade",
      key: "grade",
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      align: "right",
      sorter: (a, b) => a.total - b.total,
    },
    {
      title: "Male",
      dataIndex: "male",
      key: "male",
      align: "right",
      render: (value) => <span style={{ color: "#6d28d9" }}>{value}</span>,
    },
    {
      title: "Female",
      dataIndex: "female",
      key: "female",
      align: "right",
      render: (value) => <span style={{ color: "#e11d48" }}>{value}</span>,
    },
    {
      title: "% of School",
      key: "percent",
      align: "right",
      render: (_, record) => {
        const percent = (record.total / current.total) * 100;

        return (
          <span className="table-badge neutral">
            {formatPercent(percent)}
          </span>
        );
      },
    },
  ];

  return (
    <div className="page-wrapper">
      {/* ─────────────────────────────
          STAT CARDS
      ───────────────────────────── */}
      <div className="stats-grid">
        <StatCard
          color="blue"
          icon={<Users size={18} />}
          label="Current Enrollment"
          value={current?.total ?? "—"}
          delta={yoy?.absolute}
          deltaLabel="vs last SY"
          delay={0}
        />

        <StatCard
          color="green"
          icon={<TrendingUp size={18} />}
          label="5-Year Growth"
          value={`+${growth?.absolute ?? "—"}`}
          sub={`${formatPercent(growth?.percent)} overall increase`}
          delay={80}
        />

        <StatCard
          color="violet"
          icon={<User size={18} />}
          label="Male Enrolled"
          value={current?.male ?? "—"}
          sub={`${formatPercent(100 - fShare)} of total`}
          delay={160}
        />

        <StatCard
          color="rose"
          icon={<User size={18} />}
          label="Female Enrolled"
          value={current?.female ?? "—"}
          sub={`${formatPercent(fShare)} of total`}
          delay={240}
        />
      </div>

      {/* ─────────────────────────────
          TREND CHART
      ───────────────────────────── */}
      <EnrollmentTrendChart data={trend} />

      {/* ─────────────────────────────
          GRADE LEVEL BREAKDOWN (ANTD TABLE)
      ───────────────────────────── */}
      {current?.byGrade && (
        <div className="table-card" style={{ animationDelay: "200ms" }}>
          <div className="table-card-header">
            <h3 className="chart-title">
              Grade-Level Breakdown — {current.schoolYear}
            </h3>
            <p className="chart-sub">
              Enrollment per grade with gender split
            </p>
          </div>

          <Table
            columns={gradeColumns}
            dataSource={current.byGrade.map((g, index) => ({
              ...g,
              key: g.grade || index,
            }))}
            pagination={false}
            size="middle"
            bordered={false}
          />
        </div>
      )}

      {/* ─────────────────────────────
          MAIN ENROLLMENT TABLE
      ───────────────────────────── */}
      <EnrollmentTable data={data} />
    </div>
  );
}