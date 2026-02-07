import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import BudgetProgressBar from "../../components/charts/BudgetProgressBar";
import axiosInstance from "../../API/axiosInstance";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    month: new Date().toISOString().slice(0, 7),
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const categories = [
    "Groceries",
    "Utilities",
    "Entertainment",
    "Transportation",
    "Healthcare",
    "Dining Out",
    "Shopping",
    "Other",
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      const [budgetRes, expenseRes] = await Promise.all([
        axiosInstance.get("/budgets", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axiosInstance.get("/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setBudgets(budgetRes.data);
      setExpenses(expenseRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateSpent = (category, month) => {
    return expenses
      .filter((exp) => exp.category === category && exp.date.startsWith(month))
      .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
  };

  // CORRECTED handleSubmit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      if (editingId) {
        await axiosInstance.put(`/budgets/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axiosInstance.post("/budgets", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      resetForm();
      fetchData();
    } catch (error) {
      console.error("Error saving budget:", error);
      console.error("Error details:", error.response?.data);
      alert("Failed to save budget. Check console for details.");
    }
  };

  const handleEdit = (budget) => {
    setFormData({
      category: budget.category,
      amount: budget.amount,
      month: budget.month,
    });
    setEditingId(budget.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this budget?")) return;

    const token = localStorage.getItem("token");
    try {
      await axiosInstance.delete(`/budgets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchData();
    } catch (error) {
      console.error("Error deleting budget:", error);
    }
  };

  const resetForm = () => {
    setFormData({
      category: "",
      amount: "",
      month: new Date().toISOString().slice(0, 7),
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Navbar title="Budgets" />

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Budget Management</h2>
            <p className="text-sm text-gray-400">
              Track spending limits by category
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold transition hover:bg-indigo-500"
          >
            {showForm ? "Cancel" : "+ Set Budget"}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="mb-4 text-lg font-semibold">
              {editingId ? "Edit Budget" : "Set New Budget"}
            </h3>

            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="text-sm text-gray-400">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  required
                  className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400">Budget Amount *</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  required
                  className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Month *</label>
                <input
                  type="month"
                  value={formData.month}
                  onChange={(e) =>
                    setFormData({ ...formData, month: e.target.value })
                  }
                  required
                  className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div className="sm:col-span-3 flex gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-6 py-2 font-semibold hover:bg-indigo-500"
                >
                  {editingId ? "Update" : "Set"} Budget
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-gray-700 px-6 py-2 hover:bg-gray-800"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Budget Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : budgets.length === 0 ? (
            <p className="text-gray-400">No budgets set yet</p>
          ) : (
            budgets.map((budget) => {
              const spent = calculateSpent(budget.category, budget.month);
              const remaining = parseFloat(budget.amount) - parseFloat(spent);
              const percentage = (spent / parseFloat(budget.amount)) * 100;

              return (
                <div
                  key={budget.id}
                  className="rounded-2xl border border-gray-800 bg-gray-900 p-5"
                >
                  {/* Header */}
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{budget.category}</h3>
                      <p className="text-xs text-gray-400">
                        {new Date(budget.month + "-01").toLocaleDateString(
                          "en-US",
                          { month: "long", year: "numeric" },
                        )}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(budget)}
                        className="rounded-lg px-2 py-1 hover:bg-gray-800"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(budget.id)}
                        className="rounded-lg px-2 py-1 hover:bg-gray-800"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>

                  {/* Progress */}
                  <BudgetProgressBar
                    spent={spent}
                    budget={parseFloat(budget.amount)}
                  />

                  {/* Stats */}
                  <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <p className="text-gray-400">Budget</p>
                      <p>₹{parseFloat(budget.amount).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Spent</p>
                      <p className="text-red-400">₹{spent.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Remaining</p>
                      <p
                        className={
                          remaining < 0 ? "text-red-500" : "text-green-400"
                        }
                      >
                        ₹{remaining.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Alerts */}
                  {percentage > 100 && (
                    <div className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
                      ⚠️ Over budget by ₹{Math.abs(remaining).toFixed(2)}
                    </div>
                  )}
                  {percentage > 80 && percentage <= 100 && (
                    <div className="mt-3 rounded-lg bg-yellow-500/10 px-3 py-2 text-sm text-yellow-400">
                      ⚡ Approaching budget limit
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
