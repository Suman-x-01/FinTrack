// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../../components/common/Navbar";
// // import Sidebar from "../../Components/Common/Sidebar";
// import axiosInstance from "../../API/axiosInstance";

// export default function TransactionHistory() {
//   const [transactions, setTransactions] = useState([]);
//   const [filteredTransactions, setFilteredTransactions] = useState([]);
//   const [filters, setFilters] = useState({
//     type: "all",
//     category: "all",
//     startDate: "",
//     endDate: "",
//     searchTerm: "",
//   });
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchTransactions();
//   }, []);

//   useEffect(() => {
//     applyFilters();
//   }, [transactions, filters]);

//   const fetchTransactions = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         navigate("/");
//         return;
//       }

//       const [incomeRes, expenseRes] = await Promise.all([
//         axiosInstance.get("/income", {
//           headers: { Authorization: `Bearer ${token}` },
//         }),
//         axiosInstance.get("/expenses", {
//           headers: { Authorization: `Bearer ${token}` },
//         }),
//       ]);

//       const incomeData = incomeRes.data.map((item) => ({
//         ...item,
//         type: "income",
//         categoryOrSource: item.source,
//       }));

//       const expenseData = expenseRes.data.map((item) => ({
//         ...item,
//         type: "expense",
//         categoryOrSource: item.category,
//       }));

//       const allTransactions = [...incomeData, ...expenseData].sort(
//         (a, b) => new Date(b.date) - new Date(a.date),
//       );

//       setTransactions(allTransactions);
//     } catch (error) {
//       console.error("Error fetching transactions:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const applyFilters = () => {
//     let filtered = [...transactions];

//     // Filter by type
//     if (filters.type !== "all") {
//       filtered = filtered.filter((t) => t.type === filters.type);
//     }

//     // Filter by category
//     if (filters.category !== "all") {
//       filtered = filtered.filter(
//         (t) => t.categoryOrSource === filters.category,
//       );
//     }

//     // Filter by date range
//     if (filters.startDate) {
//       filtered = filtered.filter(
//         (t) => new Date(t.date) >= new Date(filters.startDate),
//       );
//     }
//     if (filters.endDate) {
//       filtered = filtered.filter(
//         (t) => new Date(t.date) <= new Date(filters.endDate),
//       );
//     }

//     // Search filter
//     if (filters.searchTerm) {
//       const term = filters.searchTerm.toLowerCase();
//       filtered = filtered.filter(
//         (t) =>
//           t.categoryOrSource.toLowerCase().includes(term) ||
//           (t.description && t.description.toLowerCase().includes(term)),
//       );
//     }

//     setFilteredTransactions(filtered);
//   };

//   const resetFilters = () => {
//     setFilters({
//       type: "all",
//       category: "all",
//       startDate: "",
//       endDate: "",
//       searchTerm: "",
//     });
//   };

//   const allCategories = [
//     ...new Set(transactions.map((t) => t.categoryOrSource)),
//   ];

//   const totalIncome = filteredTransactions
//     .filter((t) => t.type === "income")
//     .reduce((sum, t) => sum + parseFloat(t.amount), 0);

//   const totalExpenses = filteredTransactions
//     .filter((t) => t.type === "expense")
//     .reduce((sum, t) => sum + parseFloat(t.amount), 0);

//   // return (
//   //   <div className="app-container">
//   //     {/* <Sidebar /> */}
//   //     <div className="main-content">
//   //       <Navbar title="Transaction History" />

//   //       <div className="page-content">
//   //         <div className="history-summary">
//   //           <div className="summary-card income">
//   //             <span className="summary-label">Total Income</span>
//   //             <span className="summary-value">₹{totalIncome.toFixed(2)}</span>
//   //           </div>
//   //           <div className="summary-card expense">
//   //             <span className="summary-label">Total Expenses</span>
//   //             <span className="summary-value">₹{totalExpenses.toFixed(2)}</span>
//   //           </div>
//   //           <div className="summary-card balance">
//   //             <span className="summary-label">Net Balance</span>
//   //             <span className="summary-value">
//   //               ₹{(totalIncome - totalExpenses).toFixed(2)}
//   //             </span>
//   //           </div>
//   //         </div>

//   //         <div className="filters-card">
//   //           <h3>Filters</h3>
//   //           <div className="filters-grid">
//   //             <div className="form-group">
//   //               <label>Type</label>
//   //               <select
//   //                 value={filters.type}
//   //                 onChange={(e) =>
//   //                   setFilters({ ...filters, type: e.target.value })
//   //                 }
//   //               >
//   //                 <option value="all">All</option>
//   //                 <option value="income">Income</option>
//   //                 <option value="expense">Expense</option>
//   //               </select>
//   //             </div>

//   //             <div className="form-group">
//   //               <label>Category/Source</label>
//   //               <select
//   //                 value={filters.category}
//   //                 onChange={(e) =>
//   //                   setFilters({ ...filters, category: e.target.value })
//   //                 }
//   //               >
//   //                 <option value="all">All</option>
//   //                 {allCategories.map((cat) => (
//   //                   <option key={cat} value={cat}>
//   //                     {cat}
//   //                   </option>
//   //                 ))}
//   //               </select>
//   //             </div>

//   //             <div className="form-group">
//   //               <label>Start Date</label>
//   //               <input
//   //                 type="date"
//   //                 value={filters.startDate}
//   //                 onChange={(e) =>
//   //                   setFilters({ ...filters, startDate: e.target.value })
//   //                 }
//   //               />
//   //             </div>

//   //             <div className="form-group">
//   //               <label>End Date</label>
//   //               <input
//   //                 type="date"
//   //                 value={filters.endDate}
//   //                 onChange={(e) =>
//   //                   setFilters({ ...filters, endDate: e.target.value })
//   //                 }
//   //               />
//   //             </div>

//   //             <div className="form-group">
//   //               <label>Search</label>
//   //               <input
//   //                 type="text"
//   //                 placeholder="Search description..."
//   //                 value={filters.searchTerm}
//   //                 onChange={(e) =>
//   //                   setFilters({ ...filters, searchTerm: e.target.value })
//   //                 }
//   //               />
//   //             </div>

//   //             <div className="form-group">
//   //               <label>&nbsp;</label>
//   //               <button className="btn-secondary" onClick={resetFilters}>
//   //                 Reset Filters
//   //               </button>
//   //             </div>
//   //           </div>
//   //         </div>

//   //         <div className="data-table">
//   //           {loading ? (
//   //             <div className="loading">Loading...</div>
//   //           ) : filteredTransactions.length === 0 ? (
//   //             <p className="no-data">No transactions found</p>
//   //           ) : (
//   //             <table>
//   //               <thead>
//   //                 <tr>
//   //                   <th>Date</th>
//   //                   <th>Type</th>
//   //                   <th>Category/Source</th>
//   //                   <th>Description</th>
//   //                   <th>Amount</th>
//   //                 </tr>
//   //               </thead>
//   //               <tbody>
//   //                 {filteredTransactions.map((transaction, index) => (
//   //                   <tr key={`${transaction.type}-${transaction.id}-${index}`}>
//   //                     <td>{new Date(transaction.date).toLocaleDateString()}</td>
//   //                     <td>
//   //                       <span className={`type-badge ${transaction.type}`}>
//   //                         {transaction.type === "income" ? "Income" : "Expense"}
//   //                       </span>
//   //                     </td>
//   //                     <td>
//   //                       <span className={`category-badge ${transaction.type}`}>
//   //                         {transaction.categoryOrSource}
//   //                       </span>
//   //                     </td>
//   //                     <td>{transaction.description || "-"}</td>
//   //                     <td className={`amount-cell ${transaction.type}`}>
//   //                       {transaction.type === "income" ? "+" : "-"}₹
//   //                       {parseFloat(transaction.amount).toFixed(2)}
//   //                     </td>
//   //                   </tr>
//   //                 ))}
//   //               </tbody>
//   //             </table>
//   //           )}
//   //         </div>

//   //         {filteredTransactions.length > 0 && (
//   //           <div className="results-count">
//   //             Showing {filteredTransactions.length} of {transactions.length}{" "}
//   //             transactions
//   //           </div>
//   //         )}
//   //       </div>
//   //     </div>
//   //   </div>
//   // );

//   return (
//     <div className="min-h-screen bg-gray-950">
//       <div className="flex">
//         {/* Sidebar (optional) */}
//         {/* <Sidebar /> */}

//         <div className="flex-1">
//           <Navbar title="Transaction History" />

//           <div className="px-4 py-6 sm:px-6 lg:px-10">
//             {/* Summary Cards */}
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-lg">
//                 <p className="text-sm text-gray-400">Total Income</p>
//                 <h2 className="mt-2 text-2xl font-bold text-green-400">
//                   ₹{totalIncome.toFixed(2)}
//                 </h2>
//               </div>

//               <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-lg">
//                 <p className="text-sm text-gray-400">Total Expenses</p>
//                 <h2 className="mt-2 text-2xl font-bold text-red-400">
//                   ₹{totalExpenses.toFixed(2)}
//                 </h2>
//               </div>

//               <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-lg">
//                 <p className="text-sm text-gray-400">Net Balance</p>
//                 <h2 className="mt-2 text-2xl font-bold text-indigo-400">
//                   ₹{(totalIncome - totalExpenses).toFixed(2)}
//                 </h2>
//               </div>
//             </div>

//             {/* Filters */}
//             <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-lg">
//               <h3 className="text-lg font-semibold text-white">Filters</h3>

//               <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//                 {/* Type */}
//                 <div>
//                   <label className="text-sm font-medium text-gray-300">
//                     Type
//                   </label>
//                   <select
//                     value={filters.type}
//                     onChange={(e) =>
//                       setFilters({ ...filters, type: e.target.value })
//                     }
//                     className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
//                   >
//                     <option value="all">All</option>
//                     <option value="income">Income</option>
//                     <option value="expense">Expense</option>
//                   </select>
//                 </div>

//                 {/* Category */}
//                 <div>
//                   <label className="text-sm font-medium text-gray-300">
//                     Category / Source
//                   </label>
//                   <select
//                     value={filters.category}
//                     onChange={(e) =>
//                       setFilters({ ...filters, category: e.target.value })
//                     }
//                     className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
//                   >
//                     <option value="all">All</option>
//                     {allCategories.map((cat) => (
//                       <option key={cat} value={cat}>
//                         {cat}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Start Date */}
//                 <div>
//                   <label className="text-sm font-medium text-gray-300">
//                     Start Date
//                   </label>
//                   <input
//                     type="date"
//                     value={filters.startDate}
//                     onChange={(e) =>
//                       setFilters({ ...filters, startDate: e.target.value })
//                     }
//                     className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
//                   />
//                 </div>

//                 {/* End Date */}
//                 <div>
//                   <label className="text-sm font-medium text-gray-300">
//                     End Date
//                   </label>
//                   <input
//                     type="date"
//                     value={filters.endDate}
//                     onChange={(e) =>
//                       setFilters({ ...filters, endDate: e.target.value })
//                     }
//                     className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
//                   />
//                 </div>

//                 {/* Search */}
//                 <div>
//                   <label className="text-sm font-medium text-gray-300">
//                     Search
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="Search description..."
//                     value={filters.searchTerm}
//                     onChange={(e) =>
//                       setFilters({ ...filters, searchTerm: e.target.value })
//                     }
//                     className="mt-1 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
//                   />
//                 </div>

//                 {/* Reset Button */}
//                 <div className="flex items-end">
//                   <button
//                     onClick={resetFilters}
//                     className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 font-semibold text-white transition hover:bg-gray-700"
//                   >
//                     Reset Filters
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Table */}
//             <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 shadow-lg">
//               {loading ? (
//                 <div className="p-6 text-center text-gray-400">Loading...</div>
//               ) : filteredTransactions.length === 0 ? (
//                 <div className="p-6 text-center text-gray-400">
//                   No transactions found
//                 </div>
//               ) : (
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-sm text-gray-300">
//                     <thead className="border-b border-gray-800 bg-gray-950 text-xs uppercase text-gray-400">
//                       <tr>
//                         <th className="px-6 py-4">Date</th>
//                         <th className="px-6 py-4">Type</th>
//                         <th className="px-6 py-4">Category/Source</th>
//                         <th className="px-6 py-4">Description</th>
//                         <th className="px-6 py-4 text-right">Amount</th>
//                       </tr>
//                     </thead>

//                     <tbody>
//                       {filteredTransactions.map((transaction, index) => (
//                         <tr
//                           key={`${transaction.type}-${transaction.id}-${index}`}
//                           className="border-b border-gray-800 hover:bg-gray-950/60 transition"
//                         >
//                           <td className="px-6 py-4">
//                             {new Date(transaction.date).toLocaleDateString()}
//                           </td>

//                           <td className="px-6 py-4">
//                             <span
//                               className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                                 transaction.type === "income"
//                                   ? "bg-green-500/10 text-green-400 border border-green-500/30"
//                                   : "bg-red-500/10 text-red-400 border border-red-500/30"
//                               }`}
//                             >
//                               {transaction.type === "income"
//                                 ? "Income"
//                                 : "Expense"}
//                             </span>
//                           </td>

//                           <td className="px-6 py-4">
//                             <span
//                               className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                                 transaction.type === "income"
//                                   ? "bg-green-500/10 text-green-300 border border-green-500/30"
//                                   : "bg-red-500/10 text-red-300 border border-red-500/30"
//                               }`}
//                             >
//                               {transaction.categoryOrSource}
//                             </span>
//                           </td>

//                           <td className="px-6 py-4 text-gray-400">
//                             {transaction.description || "-"}
//                           </td>

//                           <td
//                             className={`px-6 py-4 text-right font-semibold ${
//                               transaction.type === "income"
//                                 ? "text-green-400"
//                                 : "text-red-400"
//                             }`}
//                           >
//                             {transaction.type === "income" ? "+" : "-"}₹
//                             {parseFloat(transaction.amount).toFixed(2)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>

//             {/* Count */}
//             {filteredTransactions.length > 0 && (
//               <p className="mt-4 text-sm text-gray-400">
//                 Showing{" "}
//                 <span className="font-semibold text-white">
//                   {filteredTransactions.length}
//                 </span>{" "}
//                 of{" "}
//                 <span className="font-semibold text-white">
//                   {transactions.length}
//                 </span>{" "}
//                 transactions
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import axiosInstance from "../../API/axiosInstance";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filters, setFilters] = useState({
    type: "all",
    category: "all",
    startDate: "",
    endDate: "",
    searchTerm: "",
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [transactions, filters]);

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      const [incomeRes, expenseRes] = await Promise.all([
        axiosInstance.get("/income", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axiosInstance.get("/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const incomeData = incomeRes.data.map((item) => ({
        ...item,
        type: "income",
        categoryOrSource: item.source,
      }));

      const expenseData = expenseRes.data.map((item) => ({
        ...item,
        type: "expense",
        categoryOrSource: item.category,
      }));

      const allTransactions = [...incomeData, ...expenseData].sort(
        (a, b) => new Date(b.date) - new Date(a.date),
      );

      setTransactions(allTransactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...transactions];

    // Filter by type
    if (filters.type !== "all") {
      filtered = filtered.filter((t) => t.type === filters.type);
    }

    // Filter by category
    if (filters.category !== "all") {
      filtered = filtered.filter(
        (t) => t.categoryOrSource === filters.category,
      );
    }

    // Filter by date range
    if (filters.startDate) {
      filtered = filtered.filter(
        (t) => new Date(t.date) >= new Date(filters.startDate),
      );
    }
    if (filters.endDate) {
      filtered = filtered.filter(
        (t) => new Date(t.date) <= new Date(filters.endDate),
      );
    }

    // Search filter
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.categoryOrSource.toLowerCase().includes(term) ||
          (t.description && t.description.toLowerCase().includes(term)),
      );
    }

    setFilteredTransactions(filtered);
  };

  const resetFilters = () => {
    setFilters({
      type: "all",
      category: "all",
      startDate: "",
      endDate: "",
      searchTerm: "",
    });
  };

  const allCategories = [
    ...new Set(transactions.map((t) => t.categoryOrSource)),
  ];

  const totalIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex">
        <div className="flex-1">
          <Navbar title="Transaction History" />

          <div className="px-3 py-4 sm:px-6 lg:px-10 lg:py-6">
            {/* Summary Cards */}
            <div className="mb-4 grid grid-cols-1 gap-3 sm:mb-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {/* Total Income */}
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:rounded-2xl sm:p-6">
                <p className="text-xs text-gray-400 sm:text-sm">Total Income</p>
                <h2 className="mt-1 text-xl font-bold text-green-400 sm:mt-2 sm:text-2xl">
                  ₹{totalIncome.toFixed(2)}
                </h2>
              </div>

              {/* Total Expenses */}
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:rounded-2xl sm:p-6">
                <p className="text-xs text-gray-400 sm:text-sm">
                  Total Expenses
                </p>
                <h2 className="mt-1 text-xl font-bold text-red-400 sm:mt-2 sm:text-2xl">
                  ₹{totalExpenses.toFixed(2)}
                </h2>
              </div>

              {/* Net Balance */}
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:col-span-2 sm:rounded-2xl sm:p-6 lg:col-span-1">
                <p className="text-xs text-gray-400 sm:text-sm">Net Balance</p>
                <h2 className="mt-1 text-xl font-bold text-indigo-400 sm:mt-2 sm:text-2xl">
                  ₹{(totalIncome - totalExpenses).toFixed(2)}
                </h2>
              </div>
            </div>

            {/* Filters */}
            <div className="mb-4 rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:mb-6 sm:rounded-2xl sm:p-6">
              <h3 className="mb-3 text-base font-semibold text-white sm:mb-4 sm:text-lg">
                Filters
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {/* Type */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                    Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) =>
                      setFilters({ ...filters, type: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl sm:px-4 sm:py-3"
                  >
                    <option value="all">All</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                    Category / Source
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) =>
                      setFilters({ ...filters, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl sm:px-4 sm:py-3"
                  >
                    <option value="all">All</option>
                    {allCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Start Date */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) =>
                      setFilters({ ...filters, startDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl sm:px-4 sm:py-3"
                  />
                </div>

                {/* End Date */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) =>
                      setFilters({ ...filters, endDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl sm:px-4 sm:py-3"
                  />
                </div>

                {/* Search */}
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                    Search
                  </label>
                  <input
                    type="text"
                    placeholder="Search description..."
                    value={filters.searchTerm}
                    onChange={(e) =>
                      setFilters({ ...filters, searchTerm: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl sm:px-4 sm:py-3"
                  />
                </div>

                {/* Reset Button */}
                <div className="flex items-end">
                  <button
                    onClick={resetFilters}
                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm font-semibold text-white transition hover:bg-gray-700 sm:rounded-xl sm:px-4 sm:py-3"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Transactions Display */}
            <div className="rounded-xl border border-gray-800 bg-gray-900 shadow-lg sm:rounded-2xl">
              {loading ? (
                <div className="p-6 text-center text-sm text-gray-400 sm:p-8 sm:text-base">
                  Loading...
                </div>
              ) : filteredTransactions.length === 0 ? (
                <div className="p-6 text-center text-sm text-gray-400 sm:p-8 sm:text-base">
                  No transactions found
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden overflow-x-auto p-5 md:block">
                    <table className="w-full border-collapse text-left">
                      <thead className="isolate pointer-events-none bg-gray-950">
                        <tr className="border-b border-gray-800 text-xs uppercase">
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Date
                          </th>
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Type
                          </th>
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Category/Source
                          </th>
                          <th className="py-3 font-semibold tracking-wide text-white">
                            Description
                          </th>
                          <th className="py-3 text-right font-semibold tracking-wide text-white">
                            Amount
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredTransactions.map((transaction, index) => (
                          <tr
                            key={`${transaction.type}-${transaction.id}-${index}`}
                            className="border-b border-gray-800 text-sm transition hover:bg-gray-800/40"
                          >
                            <td className="py-3 text-gray-200">
                              {new Date(transaction.date).toLocaleDateString()}
                            </td>

                            <td className="py-3">
                              <span
                                className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                                  transaction.type === "income"
                                    ? "border-green-500/30 bg-green-500/10 text-green-400"
                                    : "border-red-500/30 bg-red-500/10 text-red-400"
                                }`}
                              >
                                {transaction.type === "income"
                                  ? "Income"
                                  : "Expense"}
                              </span>
                            </td>

                            <td className="py-3">
                              <span
                                className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                                  transaction.type === "income"
                                    ? "border-green-500/30 bg-green-500/10 text-green-300"
                                    : "border-red-500/30 bg-red-500/10 text-red-300"
                                }`}
                              >
                                {transaction.categoryOrSource}
                              </span>
                            </td>

                            <td className="py-3 text-gray-300">
                              {transaction.description || "-"}
                            </td>

                            <td
                              className={`py-3 text-right font-semibold ${
                                transaction.type === "income"
                                  ? "text-green-400"
                                  : "text-red-400"
                              }`}
                            >
                              {transaction.type === "income" ? "+" : "-"}₹
                              {parseFloat(transaction.amount).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="divide-y divide-gray-800 md:hidden">
                    {filteredTransactions.map((transaction, index) => (
                      <div
                        key={`${transaction.type}-${transaction.id}-${index}`}
                        className="p-4 transition hover:bg-gray-800/40"
                      >
                        <div className="mb-3 flex items-start justify-between">
                          <div className="flex-1">
                            {/* Type and Category Badges */}
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                  transaction.type === "income"
                                    ? "border-green-500/30 bg-green-500/10 text-green-400"
                                    : "border-red-500/30 bg-red-500/10 text-red-400"
                                }`}
                              >
                                {transaction.type === "income"
                                  ? "Income"
                                  : "Expense"}
                              </span>
                              <span
                                className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                  transaction.type === "income"
                                    ? "border-green-500/30 bg-green-500/10 text-green-300"
                                    : "border-red-500/30 bg-red-500/10 text-red-300"
                                }`}
                              >
                                {transaction.categoryOrSource}
                              </span>
                            </div>

                            {/* Date */}
                            <p className="mb-1 text-xs text-gray-400">
                              {new Date(transaction.date).toLocaleDateString()}
                            </p>

                            {/* Description */}
                            <p className="text-sm text-gray-300">
                              {transaction.description || "No description"}
                            </p>
                          </div>

                          {/* Amount */}
                          <div className="ml-3 text-right">
                            <p
                              className={`text-lg font-bold ${
                                transaction.type === "income"
                                  ? "text-green-400"
                                  : "text-red-400"
                              }`}
                            >
                              {transaction.type === "income" ? "+" : "-"}₹
                              {parseFloat(transaction.amount).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Results Count */}
            {filteredTransactions.length > 0 && (
              <p className="mt-3 text-xs text-gray-400 sm:mt-4 sm:text-sm">
                Showing{" "}
                <span className="font-semibold text-white">
                  {filteredTransactions.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-white">
                  {transactions.length}
                </span>{" "}
                transactions
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
