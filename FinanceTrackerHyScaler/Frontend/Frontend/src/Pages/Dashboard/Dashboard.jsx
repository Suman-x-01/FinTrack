import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../API/axiosInstance";
import Navbar from "../../components/common/Navbar";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    netBalance: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
  });

  const [recentTransactions, setRecentTransactions] = useState([]);
  const [topExpenseCategories, setTopExpenseCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      // Fetch income and expenses
      const [incomeRes, expenseRes] = await Promise.all([
        axiosInstance.get("/income", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axiosInstance.get("/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const incomes = incomeRes.data || [];
      const expenses = expenseRes.data || [];

      // Calculate totals
      const totalIncome = incomes.reduce(
        (sum, item) => sum + parseFloat(item.amount || 0),
        0,
      );
      const totalExpenses = expenses.reduce(
        (sum, item) => sum + parseFloat(item.amount || 0),
        0,
      );

      // Calculate monthly totals (current month)
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();

      const monthlyIncome = incomes
        .filter((item) => {
          const date = new Date(item.date);
          return (
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
          );
        })
        .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);

      const monthlyExpenses = expenses
        .filter((item) => {
          const date = new Date(item.date);
          return (
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
          );
        })
        .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);

      setStats({
        totalIncome,
        totalExpenses,
        netBalance: totalIncome - totalExpenses,
        monthlyIncome,
        monthlyExpenses,
      });

      // Get recent transactions (last 5)
      const allTransactions = [
        ...incomes.map((item) => ({
          ...item,
          type: "income",
          categoryOrSource: item.source,
        })),
        ...expenses.map((item) => ({
          ...item,
          type: "expense",
          categoryOrSource: item.category,
        })),
      ]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

      setRecentTransactions(allTransactions);

      // Get top expense categories
      const categoryTotals = {};
      expenses.forEach((expense) => {
        const category = expense.category;
        categoryTotals[category] =
          (categoryTotals[category] || 0) + parseFloat(expense.amount || 0);
      });

      const topCategories = Object.entries(categoryTotals)
        .map(([category, amount]) => ({ category, amount }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);

      setTopExpenseCategories(topCategories);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const savingsRate =
    stats.monthlyIncome > 0
      ? ((stats.monthlyIncome - stats.monthlyExpenses) / stats.monthlyIncome) *
        100
      : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <div className="flex">
          <div className="flex-1">
            <Navbar title="Dashboard" />
            <div className="flex items-center justify-center p-8">
              <p className="text-gray-400">Loading dashboard...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex">
        <div className="flex-1">
          <Navbar title="Dashboard" />

          <div className="px-3 py-4 sm:px-6 lg:px-10 lg:py-6">
            {/* Welcome Section */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                {getGreeting()}
              </h1>
              <p className="mt-1 text-sm text-gray-400 sm:text-base">
                Here's your financial overview
              </p>
            </div>

            {/* Stats Grid - Main Cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Total Income */}
              <div className="rounded-xl border border-gray-800 bg-gradient-to-br from-green-500/10 to-gray-900 p-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-400 sm:text-sm">
                      Total Income
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-green-400 sm:text-2xl">
                      ₹{stats.totalIncome.toFixed(2)}
                    </h3>
                  </div>
                  <div className="rounded-full bg-green-500/20 p-3">
                    <svg
                      className="h-6 w-6 text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Total Expenses */}
              <div className="rounded-xl border border-gray-800 bg-gradient-to-br from-red-500/10 to-gray-900 p-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-400 sm:text-sm">
                      Total Expenses
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-red-400 sm:text-2xl">
                      ₹{stats.totalExpenses.toFixed(2)}
                    </h3>
                  </div>
                  <div className="rounded-full bg-red-500/20 p-3">
                    <svg
                      className="h-6 w-6 text-red-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Net Balance */}
              <div className="rounded-xl border border-gray-800 bg-gradient-to-br from-indigo-500/10 to-gray-900 p-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-400 sm:text-sm">
                      Net Balance
                    </p>
                    <h3
                      className={`mt-2 text-xl font-bold sm:text-2xl ${
                        stats.netBalance >= 0
                          ? "text-indigo-400"
                          : "text-red-400"
                      }`}
                    >
                      ₹{stats.netBalance.toFixed(2)}
                    </h3>
                  </div>
                  <div className="rounded-full bg-indigo-500/20 p-3">
                    <svg
                      className="h-6 w-6 text-indigo-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Savings Rate */}
              <div className="rounded-xl border border-gray-800 bg-gradient-to-br from-purple-500/10 to-gray-900 p-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-400 sm:text-sm">
                      Savings Rate
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-purple-400 sm:text-2xl">
                      {savingsRate.toFixed(1)}%
                    </h3>
                  </div>
                  <div className="rounded-full bg-purple-500/20 p-3">
                    <svg
                      className="h-6 w-6 text-purple-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* This Month Stats */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Monthly Income */}
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5 shadow-lg">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-300">
                    This Month's Income
                  </h4>
                  <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs font-semibold text-green-400">
                    Income
                  </span>
                </div>
                <p className="text-2xl font-bold text-green-400">
                  ₹{stats.monthlyIncome.toFixed(2)}
                </p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-800">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-green-400"
                    style={{
                      width: `${Math.min(
                        (stats.monthlyIncome / (stats.totalIncome || 1)) * 100,
                        100,
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Monthly Expenses */}
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5 shadow-lg">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-300">
                    This Month's Expenses
                  </h4>
                  <span className="rounded-full bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-400">
                    Expense
                  </span>
                </div>
                <p className="text-2xl font-bold text-red-400">
                  ₹{stats.monthlyExpenses.toFixed(2)}
                </p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-800">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-red-400"
                    style={{
                      width: `${Math.min(
                        (stats.monthlyExpenses / (stats.totalExpenses || 1)) *
                          100,
                        100,
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Recent Transactions */}
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5 shadow-lg">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    Recent Transactions
                  </h3>
                  <button
                    onClick={() => navigate("/transaction-history")}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    View All →
                  </button>
                </div>

                {recentTransactions.length === 0 ? (
                  <p className="py-8 text-center text-sm text-gray-400">
                    No transactions yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {recentTransactions.map((transaction, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border border-gray-800 bg-gray-950 p-3 transition hover:bg-gray-800/40"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`rounded-full p-2 ${
                              transaction.type === "income"
                                ? "bg-green-500/20"
                                : "bg-red-500/20"
                            }`}
                          >
                            {transaction.type === "income" ? (
                              <svg
                                className="h-4 w-4 text-green-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M7 11l5-5m0 0l5 5m-5-5v12"
                                />
                              </svg>
                            ) : (
                              <svg
                                className="h-4 w-4 text-red-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M17 13l-5 5m0 0l-5-5m5 5V6"
                                />
                              </svg>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-white">
                              {transaction.categoryOrSource}
                            </p>
                            <p className="text-xs text-gray-400">
                              {new Date(transaction.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <p
                          className={`text-sm font-bold ${
                            transaction.type === "income"
                              ? "text-green-400"
                              : "text-red-400"
                          }`}
                        >
                          {transaction.type === "income" ? "+" : "-"}₹
                          {parseFloat(transaction.amount).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Top Expense Categories */}
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5 shadow-lg">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    Top Expense Categories
                  </h3>
                  <button
                    onClick={() => navigate("/expenses")}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    View All →
                  </button>
                </div>

                {topExpenseCategories.length === 0 ? (
                  <p className="py-8 text-center text-sm text-gray-400">
                    No expenses yet
                  </p>
                ) : (
                  <div className="space-y-4">
                    {topExpenseCategories.map((category, index) => {
                      const percentage =
                        (category.amount / stats.totalExpenses) * 100;
                      return (
                        <div key={index}>
                          <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">
                                {index === 0
                                  ? "🥇"
                                  : index === 1
                                    ? "🥈"
                                    : index === 2
                                      ? "🥉"
                                      : "📊"}
                              </span>
                              <span className="text-sm font-medium text-gray-300">
                                {category.category}
                              </span>
                            </div>
                            <span className="text-sm font-bold text-red-400">
                              ₹{category.amount.toFixed(2)}
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-800">
                            <div
                              className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <p className="mt-1 text-xs text-gray-500">
                            {percentage.toFixed(1)}% of total expenses
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <button
                onClick={() => navigate("/income")}
                className="rounded-xl border border-gray-800 bg-gray-900 p-4 text-center transition hover:bg-gray-800"
              >
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
                  <svg
                    className="h-6 w-6 text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-white">Add Income</p>
              </button>

              <button
                onClick={() => navigate("/expenses")}
                className="rounded-xl border border-gray-800 bg-gray-900 p-4 text-center transition hover:bg-gray-800"
              >
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20">
                  <svg
                    className="h-6 w-6 text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 12H4"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-white">Add Expense</p>
              </button>

              <button
                onClick={() => navigate("/budgets")}
                className="rounded-xl border border-gray-800 bg-gray-900 p-4 text-center transition hover:bg-gray-800"
              >
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/20">
                  <svg
                    className="h-6 w-6 text-indigo-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-white">
                  Manage Budget
                </p>
              </button>

              <button
                onClick={() => navigate("/transaction-history")}
                className="rounded-xl border border-gray-800 bg-gray-900 p-4 text-center transition hover:bg-gray-800"
              >
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/20">
                  <svg
                    className="h-6 w-6 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-white">View History</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
