import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
// import Sidebar from "../../components/common/Sidebar";
import axiosInstance from "../../API/axiosInstance";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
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
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      const response = await axiosInstance.get("/expenses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    // try {
    //   if (editingId) {
    //     await axiosInstance.put(`/expenses/${editingId}`, formData, {
    //       headers: { Authorization: `Bearer ${token}` },
    //     });
    //   } else {
    //     await axiosInstance.post("/expenses", formData, {
    //       headers: { Authorization: `Bearer ${token}` },
    //     });
    //   }

    //   resetForm();
    //   fetchExpenses();
    // } catch (error) {
    //   console.error("Error saving expense:", error);
    // }
    // try {
    //   const payload = {
    //     ...formData,
    //     userId: 1, // TEMP: replace later with JWT userId
    //   };

    //   if (editingId) {
    //     await axiosInstance.put(`/expenses/${editingId}`, payload, {
    //       headers: { Authorization: `Bearer ${token}` },
    //     });
    //   } else {
    //     await axiosInstance.post("/expenses", payload, {
    //       headers: { Authorization: `Bearer ${token}` },
    //     });
    //   }

    //   resetForm();
    //   fetchExpenses();
    // } catch (error) {
    //   console.error("Error saving expense:", error);
    //   alert(error.response?.data || "Failed to save expense");
    // }

    try {
      const payload = {
        ...formData,
        userId: 4, // suman@test.com
      };

      if (editingId) {
        await axiosInstance.put(`/expenses/${editingId}`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axiosInstance.post("/expenses", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      resetForm();
      fetchExpenses();
    } catch (error) {
      console.error("Error saving expense:", error);
      alert(error.response?.data || "Failed to save expense");
    }
  };

  const handleEdit = (expense) => {
    setFormData({
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
      date: expense.date.split("T")[0],
    });
    setEditingId(expense.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?"))
      return;

    const token = localStorage.getItem("token");
    try {
      await axiosInstance.delete(`/expenses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchExpenses();
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      category: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
    });
    setEditingId(null);
    setShowForm(false);
  };

  const totalExpenses = expenses.reduce(
    (sum, exp) => sum + parseFloat(exp.amount),
    0,
  );

  // return (
  //   <div className="app-container">
  //     {/* <Sidebar /> */}
  //     <div className="main-content">
  //       <Navbar title="Expenses" />

  //       <div className="page-content">
  //         <div className="page-header">
  //           <div>
  //             <h2>Manage Expenses</h2>
  //             <p className="total-amount">Total: ₹{totalExpenses.toFixed(2)}</p>
  //           </div>
  //           <button
  //             className="btn-primary"
  //             onClick={() => setShowForm(!showForm)}
  //           >
  //             {showForm ? "Cancel" : "+ Add Expense"}
  //           </button>
  //         </div>

  //         {showForm && (
  //           <div className="form-card">
  //             <h3>{editingId ? "Edit Expense" : "Add New Expense"}</h3>
  //             <form onSubmit={handleSubmit}>
  //               <div className="form-row">
  //                 <div className="form-group">
  //                   <label>Amount *</label>
  //                   <input
  //                     type="number"
  //                     step="0.01"
  //                     placeholder="0.00"
  //                     value={formData.amount}
  //                     onChange={(e) =>
  //                       setFormData({ ...formData, amount: e.target.value })
  //                     }
  //                     required
  //                   />
  //                 </div>

  //                 <div className="form-group">
  //                   <label>Category *</label>
  //                   <select
  //                     value={formData.category}
  //                     onChange={(e) =>
  //                       setFormData({ ...formData, category: e.target.value })
  //                     }
  //                     required
  //                   >
  //                     <option value="">Select category</option>
  //                     {categories.map((cat) => (
  //                       <option key={cat} value={cat}>
  //                         {cat}
  //                       </option>
  //                     ))}
  //                   </select>
  //                 </div>

  //                 <div className="form-group">
  //                   <label>Date *</label>
  //                   <input
  //                     type="date"
  //                     value={formData.date}
  //                     onChange={(e) =>
  //                       setFormData({ ...formData, date: e.target.value })
  //                     }
  //                     required
  //                   />
  //                 </div>
  //               </div>

  //               <div className="form-group">
  //                 <label>Description</label>
  //                 <input
  //                   type="text"
  //                   placeholder="Optional description"
  //                   value={formData.description}
  //                   onChange={(e) =>
  //                     setFormData({ ...formData, description: e.target.value })
  //                   }
  //                 />
  //               </div>

  //               <div className="form-actions">
  //                 <button type="submit" className="btn-primary">
  //                   {editingId ? "Update" : "Add"} Expense
  //                 </button>
  //                 <button
  //                   type="button"
  //                   className="btn-secondary"
  //                   onClick={resetForm}
  //                 >
  //                   Cancel
  //                 </button>
  //               </div>
  //             </form>
  //           </div>
  //         )}

  //         <div className="data-table">
  //           {loading ? (
  //             <div className="loading">Loading...</div>
  //           ) : expenses.length === 0 ? (
  //             <p className="no-data">No expenses recorded yet</p>
  //           ) : (
  //             <table>
  //               <thead>
  //                 <tr>
  //                   <th>Date</th>
  //                   <th>Category</th>
  //                   <th>Description</th>
  //                   <th>Amount</th>
  //                   <th>Actions</th>
  //                 </tr>
  //               </thead>
  //               <tbody>
  //                 {expenses.map((expense) => (
  //                   <tr key={expense.id}>
  //                     <td>{new Date(expense.date).toLocaleDateString()}</td>
  //                     <td>
  //                       <span className="category-badge">
  //                         {expense.category}
  //                       </span>
  //                     </td>
  //                     <td>{expense.description || "-"}</td>
  //                     <td className="amount-cell">
  //                       ₹{parseFloat(expense.amount).toFixed(2)}
  //                     </td>
  //                     <td>
  //                       <button
  //                         className="btn-icon"
  //                         onClick={() => handleEdit(expense)}
  //                         title="Edit"
  //                       >
  //                         ✏️
  //                       </button>
  //                       <button
  //                         className="btn-icon"
  //                         onClick={() => handleDelete(expense.id)}
  //                         title="Delete"
  //                       >
  //                         🗑️
  //                       </button>
  //                     </td>
  //                   </tr>
  //                 ))}
  //               </tbody>
  //             </table>
  //           )}
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  // return (
  //   <div className="min-h-screen bg-gray-950 text-white">
  //     <div className="flex">
  //       {/* Sidebar (optional) */}
  //       {/* <Sidebar /> */}

  //       <div className="flex-1">
  //         <Navbar title="Expenses" />

  //         <div className="px-4 py-6 sm:px-6 lg:px-10">
  //           {/* Header */}
  //           <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between">
  //             <div>
  //               <h2 className="text-xl font-bold text-white sm:text-2xl">
  //                 Manage Expenses
  //               </h2>
  //               <p className="mt-1 text-sm text-gray-300">
  //                 Total:{" "}
  //                 <span className="font-semibold text-red-400">
  //                   ₹{totalExpenses.toFixed(2)}
  //                 </span>
  //               </p>
  //             </div>

  //             <button
  //               className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
  //               onClick={() => setShowForm(!showForm)}
  //             >
  //               {showForm ? "Cancel" : "+ Add Expense"}
  //             </button>
  //           </div>

  //           {/* Form */}
  //           {showForm && (
  //             <div className="mb-6 rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-lg">
  //               <h3 className="mb-4 text-lg font-semibold text-white">
  //                 {editingId ? "Edit Expense" : "Add New Expense"}
  //               </h3>

  //               <form onSubmit={handleSubmit} className="space-y-4">
  //                 {/* Row */}
  //                 <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
  //                   {/* Amount */}
  //                   <div>
  //                     <label className="mb-1 block text-sm font-medium text-gray-300">
  //                       Amount *
  //                     </label>
  //                     <input
  //                       type="number"
  //                       step="0.01"
  //                       placeholder="0.00"
  //                       value={formData.amount}
  //                       onChange={(e) =>
  //                         setFormData({ ...formData, amount: e.target.value })
  //                       }
  //                       required
  //                       className="w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
  //                     />
  //                   </div>

  //                   {/* Category */}
  //                   <div>
  //                     <label className="mb-1 block text-sm font-medium text-gray-300">
  //                       Category *
  //                     </label>
  //                     <select
  //                       value={formData.category}
  //                       onChange={(e) =>
  //                         setFormData({ ...formData, category: e.target.value })
  //                       }
  //                       required
  //                       className="w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
  //                     >
  //                       <option value="">Select category</option>
  //                       {categories.map((cat) => (
  //                         <option key={cat} value={cat}>
  //                           {cat}
  //                         </option>
  //                       ))}
  //                     </select>
  //                   </div>

  //                   {/* Date */}
  //                   <div>
  //                     <label className="mb-1 block text-sm font-medium text-gray-300">
  //                       Date *
  //                     </label>
  //                     <input
  //                       type="date"
  //                       value={formData.date}
  //                       onChange={(e) =>
  //                         setFormData({ ...formData, date: e.target.value })
  //                       }
  //                       required
  //                       className="w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
  //                     />
  //                   </div>
  //                 </div>

  //                 {/* Description */}
  //                 <div>
  //                   <label className="mb-1 block text-sm font-medium text-gray-300">
  //                     Description
  //                   </label>
  //                   <input
  //                     type="text"
  //                     placeholder="Optional description"
  //                     value={formData.description}
  //                     onChange={(e) =>
  //                       setFormData({
  //                         ...formData,
  //                         description: e.target.value,
  //                       })
  //                     }
  //                     className="w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
  //                   />
  //                 </div>

  //                 {/* Actions */}
  //                 <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
  //                   <button
  //                     type="submit"
  //                     className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
  //                   >
  //                     {editingId ? "Update" : "Add"} Expense
  //                   </button>

  //                   <button
  //                     type="button"
  //                     onClick={resetForm}
  //                     className="rounded-xl border border-gray-700 bg-gray-950 px-5 py-2 text-sm font-semibold text-gray-200 transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-700/40"
  //                   >
  //                     Cancel
  //                   </button>
  //                 </div>
  //               </form>
  //             </div>
  //           )}

  //           {/* Table */}
  //           <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-lg">
  //             {loading ? (
  //               <div className="text-center text-gray-300">Loading...</div>
  //             ) : expenses.length === 0 ? (
  //               <p className="text-center text-gray-400">
  //                 No expenses recorded yet
  //               </p>
  //             ) : (
  //               <div className="overflow-x-auto">
  //                 <table className="w-full border-collapse text-left">
  //                   {/* <thead>
  //                     <tr className="border-b border-gray-800 text-sm text-gray-300"> */}
  //                   {/* <thead className="bg-gray-950">
  //                     <tr className="border-b border-gray-800 text-sm text-white">

  //                       <th className="py-3 font-semibold tracking-wide">
  //                         Date
  //                       </th>

  //                       <th className="py-3 font-semibold tracking-wide">
  //                         Category
  //                       </th>
  //                       <th className="py-3 font-semibold tracking-wide">
  //                         Description
  //                       </th>
  //                       <th className="py-3 font-semibold tracking-wide">
  //                         Amount
  //                       </th>
  //                       <th className="py-3 font-semibold tracking-wide">
  //                         Actions
  //                       </th>
  //                     </tr>
  //                   </thead> */}
  //                   <thead className="bg-gray-950 isolate pointer-events-none">
  //                     <tr className="border-b border-gray-800 text-sm">
  //                       <th className="py-3 font-semibold tracking-wide text-white">
  //                         Date
  //                       </th>
  //                       <th className="py-3 font-semibold tracking-wide text-white">
  //                         Category
  //                       </th>
  //                       <th className="py-3 font-semibold tracking-wide text-white">
  //                         Description
  //                       </th>
  //                       <th className="py-3 font-semibold tracking-wide text-white">
  //                         Amount
  //                       </th>
  //                       <th className="py-3 font-semibold tracking-wide text-white">
  //                         Actions
  //                       </th>
  //                     </tr>
  //                   </thead>

  //                   <tbody>
  //                     {expenses.map((expense) => (
  //                       <tr
  //                         key={expense.id}
  //                         className="border-b border-gray-800 text-sm hover:bg-gray-800/40"
  //                       >
  //                         <td className="py-3 text-gray-200">
  //                           {new Date(expense.date).toLocaleDateString()}
  //                         </td>

  //                         <td className="py-3">
  //                           <span className="rounded-full bg-indigo-600/20 px-3 py-1 text-xs font-semibold text-indigo-300">
  //                             {expense.category}
  //                           </span>
  //                         </td>

  //                         <td className="py-3 text-gray-300">
  //                           {expense.description || "-"}
  //                         </td>

  //                         <td className="py-3 font-semibold text-red-400">
  //                           ₹{parseFloat(expense.amount).toFixed(2)}
  //                         </td>

  //                         <td className="py-3">
  //                           <div className="flex items-center gap-2">
  //                             <button
  //                               className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-gray-200 transition hover:bg-gray-800"
  //                               onClick={() => handleEdit(expense)}
  //                               title="Edit"
  //                             >
  //                               ✏️ Edit
  //                             </button>

  //                             <button
  //                               className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-red-300 transition hover:bg-red-600/20"
  //                               onClick={() => handleDelete(expense.id)}
  //                               title="Delete"
  //                             >
  //                               🗑️ Delete
  //                             </button>
  //                           </div>
  //                         </td>
  //                       </tr>
  //                     ))}
  //                   </tbody>
  //                 </table>
  //               </div>
  //             )}
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex">
        <div className="flex-1">
          {/* Navbar */}
          {/* <nav className="border-b border-gray-800 bg-gray-900 px-4 py-4 sm:px-6 lg:px-10">
            <h1 className="text-xl font-bold text-white sm:text-2xl">
              Expenses
            </h1>
          </nav> */}
          <Navbar title="Expense" />
          <div className="px-3 py-4 sm:px-6 lg:px-10 lg:py-6">
            {/* Header Card */}
            <div className="mb-4 flex flex-col gap-3 rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:p-5">
              <div className="flex-1">
                <h2 className="text-lg font-bold text-white sm:text-xl lg:text-2xl">
                  Manage Expenses
                </h2>
                <p className="mt-1 text-sm text-gray-300 sm:text-base">
                  Total:{" "}
                  <span className="font-semibold text-red-400">
                    ₹{totalExpenses.toFixed(2)}
                  </span>
                </p>
              </div>

              <button
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:w-auto sm:rounded-xl sm:px-5"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? "Cancel" : "+ Add Expense"}
              </button>
            </div>

            {/* Form */}
            {showForm && (
              <div className="mb-4 rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:mb-6 sm:rounded-2xl sm:p-5">
                <h3 className="mb-3 text-base font-semibold text-white sm:mb-4 sm:text-lg">
                  {editingId ? "Edit Expense" : "Add New Expense"}
                </h3>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-3 sm:space-y-4"
                >
                  {/* Form Fields */}
                  <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
                    {/* Amount */}
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                        Amount *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.amount}
                        onChange={(e) =>
                          setFormData({ ...formData, amount: e.target.value })
                        }
                        required
                        className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                        Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        required
                        className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
                      >
                        <option value="">Select category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                        Date *
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        required
                        className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                      Description
                    </label>
                    <input
                      type="text"
                      placeholder="Optional description"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <button
                      type="submit"
                      className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:w-auto sm:rounded-xl sm:px-5"
                    >
                      {editingId ? "Update" : "Add"} Expense
                    </button>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-2.5 text-sm font-semibold text-gray-200 transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-700/40 sm:w-auto sm:rounded-xl sm:px-5"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Expenses Display */}
            <div className="rounded-xl border border-gray-800 bg-gray-900 shadow-lg sm:rounded-2xl">
              {loading ? (
                <div className="p-8 text-center text-gray-300">Loading...</div>
              ) : expenses.length === 0 ? (
                <p className="p-8 text-center text-sm text-gray-400 sm:text-base">
                  No expenses recorded yet
                </p>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden overflow-x-auto p-5 md:block">
                    <table className="w-full border-collapse text-left">
                      <thead className="isolate pointer-events-none bg-gray-950">
                        <tr className="border-b border-gray-800 text-sm">
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Date
                          </th>
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Category
                          </th>
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Description
                          </th>
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Amount
                          </th>
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Actions
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {expenses.map((expense) => (
                          <tr
                            key={expense.id}
                            className="border-b border-gray-800 text-sm transition hover:bg-gray-800/40"
                          >
                            <td className="py-3 text-gray-200">
                              {new Date(expense.date).toLocaleDateString()}
                            </td>

                            <td className="py-3">
                              <span className="inline-block rounded-full bg-indigo-600/20 px-3 py-1 text-xs font-semibold text-indigo-300">
                                {expense.category}
                              </span>
                            </td>

                            <td className="py-3 text-gray-300">
                              {expense.description || "-"}
                            </td>

                            <td className="py-3 font-semibold text-red-400">
                              ₹{parseFloat(expense.amount).toFixed(2)}
                            </td>

                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <button
                                  className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-gray-200 transition hover:bg-gray-800"
                                  onClick={() => handleEdit(expense)}
                                  title="Edit"
                                >
                                  ✏️ Edit
                                </button>

                                <button
                                  className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-red-300 transition hover:bg-red-600/20"
                                  onClick={() => handleDelete(expense.id)}
                                  title="Delete"
                                >
                                  🗑️ Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="divide-y divide-gray-800 md:hidden">
                    {expenses.map((expense) => (
                      <div
                        key={expense.id}
                        className="p-4 transition hover:bg-gray-800/40"
                      >
                        <div className="mb-3 flex items-start justify-between">
                          <div className="flex-1">
                            <div className="mb-1 flex items-center gap-2">
                              <span className="inline-block rounded-full bg-indigo-600/20 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
                                {expense.category}
                              </span>
                              <span className="text-xs text-gray-400">
                                {new Date(expense.date).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-sm text-gray-300">
                              {expense.description || "No description"}
                            </p>
                          </div>
                          <div className="ml-3 text-right">
                            <p className="text-lg font-bold text-red-400">
                              ₹{parseFloat(expense.amount).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            className="flex-1 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-xs font-semibold text-gray-200 transition hover:bg-gray-800"
                            onClick={() => handleEdit(expense)}
                          >
                            ✏️ Edit
                          </button>

                          <button
                            className="flex-1 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-600/20"
                            onClick={() => handleDelete(expense.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
