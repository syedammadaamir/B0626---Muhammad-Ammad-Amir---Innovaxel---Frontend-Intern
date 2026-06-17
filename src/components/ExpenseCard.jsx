const CATEGORY_COLORS = {
  Food: "#f59e0b",
  Transport: "#3b82f6",
  Utilities: "#8b5cf6",
  Entertainment: "#ec4899",
  Health: "#10b981",
  Shopping: "#f97316",
  Education: "#06b6d4",
  Other: "#64748b",
};

export default function ExpenseCard({ expense, onEdit, onDelete }) {
  return (
    <div className="expense-card">
      <div className="card-left">
        <span
          className="cat-dot"
          style={{ background: CATEGORY_COLORS[expense.category] || "#64748b" }}
        />
        <div>
          <p className="card-title">{expense.title}</p>
          <p className="card-meta">
            <span
              className="cat-tag"
              style={{ color: CATEGORY_COLORS[expense.category] }}
            >
              {expense.category}
            </span>
            &nbsp;·&nbsp;{expense.date}
          </p>
          {expense.notes && <p className="card-notes">{expense.notes}</p>}
        </div>
      </div>
      <div className="card-right">
        <p className="card-amount">
          PKR {Number(expense.amount).toLocaleString()}
        </p>
        <div className="card-actions">
          <button className="btn-edit" onClick={() => onEdit(expense)}>
            ✏️
          </button>
          <button className="btn-delete" onClick={() => onDelete(expense.id)}>
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
