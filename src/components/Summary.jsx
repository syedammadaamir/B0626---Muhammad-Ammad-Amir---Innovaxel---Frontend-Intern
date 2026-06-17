import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#f59e0b",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#10b981",
  "#f97316",
  "#06b6d4",
  "#64748b",
];

export default function Summary({ expenses, categories }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryData = categories
    .map((cat, i) => ({
      name: cat,
      value: expenses
        .filter((e) => e.category === cat)
        .reduce((s, e) => s + e.amount, 0),
      color: COLORS[i],
    }))
    .filter((d) => d.value > 0);

  return (
    <div className="summary">
      <div className="stat-card">
        <p className="stat-label">Total Spent</p>
        <p className="stat-value">PKR {total.toLocaleString()}</p>
        <p className="stat-sub">
          {expenses.length} transaction{expenses.length !== 1 ? "s" : ""}
        </p>
      </div>

      {categoryData.length > 0 ? (
        <div className="charts-grid">
          <div className="chart-card">
            <h3 className="chart-title">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                >
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v) => `PKR ${v.toLocaleString()}`}
                  contentStyle={{
                    background: "#1e1e35",
                    border: "1px solid #2d2d44",
                    borderRadius: 8,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Spending by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={categoryData}
                margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
              >
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                <Tooltip
                  formatter={(v) => `PKR ${v.toLocaleString()}`}
                  contentStyle={{
                    background: "#1e1e35",
                    border: "1px solid #2d2d44",
                    borderRadius: 8,
                  }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-icon">📊</p>
          <p className="empty-text">Add expenses to see your summary!</p>
        </div>
      )}
    </div>
  );
}
