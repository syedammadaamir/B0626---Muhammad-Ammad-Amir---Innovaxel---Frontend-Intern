import { useState, useEffect } from "react";

export default function ExpenseForm({
  onSubmit,
  onCancel,
  editData,
  categories,
}) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: categories[0],
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.amount || Number(form.amount) <= 0)
      e.amount = "Enter a valid amount";
    if (!form.date) e.date = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onSubmit({ ...form, amount: parseFloat(form.amount) });
  };

  return (
    <div className="form-card">
      <h2 className="form-title">
        {editData ? "✏️ Edit Expense" : "➕ New Expense"}
      </h2>

      {[
        {
          label: "Title *",
          key: "title",
          type: "text",
          placeholder: "e.g. Dinner with friends",
        },
        {
          label: "Amount (PKR) *",
          key: "amount",
          type: "number",
          placeholder: "e.g. 2200",
        },
        { label: "Date *", key: "date", type: "date" },
      ].map(({ label, key, type, placeholder }) => (
        <div className="field" key={key}>
          <label>{label}</label>
          <input
            type={type}
            value={form[key]}
            placeholder={placeholder}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className={errors[key] ? "error" : ""}
          />
          {errors[key] && <span className="error-msg">{errors[key]}</span>}
        </div>
      ))}

      <div className="field">
        <label>Category *</label>
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Notes (optional)</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Any extra details..."
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button className="btn-cancel" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn-primary" onClick={handleSubmit}>
          {editData ? "Update" : "Add Expense"}
        </button>
      </div>
    </div>
  );
}
