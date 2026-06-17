import ExpenseCard from "./ExpenseCard";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon">🧾</p>
        <p className="empty-text">No expenses yet. Add your first one!</p>
      </div>
    );
  }
  return (
    <div className="expense-list">
      {expenses.map((exp) => (
        <ExpenseCard
          key={exp.id}
          expense={exp}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
