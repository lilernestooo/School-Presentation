// src/components/tables/EnrollmentTable.jsx
import { Table, Tag } from "antd";
import { formatSY } from "../../utils/formatters";

export default function EnrollmentTable({ data = [] }) {
  const columns = [
    {
      title: "School Year",
      dataIndex: "schoolYear",
      key: "schoolYear",
      render: (text) => (
        <span style={{ fontWeight: 600 }}>{formatSY(text)}</span>
      ),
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
      title: "YoY Change",
      key: "change",
      align: "right",
      render: (_, __, index) => {
        const current = data[index];
        const prev = data[index - 1];

        if (!prev) return "—";

        const diff = current.total - prev.total;
        const isUp = diff >= 0;

        return (
          <Tag color={isUp ? "green" : "red"}>
            {isUp ? "+" : ""}
            {diff}
          </Tag>
        );
      },
    },
  ];

  return (
    <div className="table-card">
      <div className="table-card-header">
        <h3 className="chart-title">Enrollment by School Year</h3>
        <p className="chart-sub">Breakdown by total, male & female</p>
      </div>

      <Table
        columns={columns}
        dataSource={data.map((item, index) => ({
          ...item,
          key: item.schoolYear || index,
        }))}
        pagination={{ pageSize: 5 }}
        bordered={false}
        size="middle"
      />
    </div>
  );
}