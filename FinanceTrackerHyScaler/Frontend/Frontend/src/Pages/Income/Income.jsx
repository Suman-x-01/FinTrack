// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axiosInstance from "../../API/axiosInstance";
// import Navbar from "../../components/common/Navbar";

// export default function Income() {
//   const [incomes, setIncomes] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState(null);

//   const [formData, setFormData] = useState({
//     amount: "",
//     source: "",
//     description: "",
//     date: new Date().toISOString().split("T")[0],
//     frequency: "one-time",
//   });

//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const sources = [
//     "Salary",
//     "Freelance",
//     "Business",
//     "Investment",
//     "Bonus",
//     "Gift",
//     "Other",
//   ];

//   const frequencies = [
//     { value: "one-time", label: "One Time" },
//     { value: "daily", label: "Daily" },
//     { value: "weekly", label: "Weekly" },
//     { value: "monthly", label: "Monthly" },
//     { value: "yearly", label: "Yearly" },
//   ];

//   useEffect(() => {
//     fetchIncomes();
//     // eslint-disable-next-line
//   }, []);

//   const fetchIncomes = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         navigate("/");
//         return;
//       }

//       const response = await axiosInstance.get("/income", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setIncomes(response.data || []);
//     } catch (error) {
//       console.error("Error fetching incomes:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       amount: "",
//       source: "",
//       description: "",
//       date: new Date().toISOString().split("T")[0],
//       frequency: "one-time",
//     });
//     setEditingId(null);
//     setShowForm(false);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const token = localStorage.getItem("token");

//     try {
//       if (editingId) {
//         await axiosInstance.put(`/income/${editingId}`, formData, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//       } else {
//         await axiosInstance.post("/income", formData, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//       }

//       resetForm();
//       fetchIncomes();
//     } catch (error) {
//       console.error("Error saving income:", error);
//     }
//   };

//   const handleEdit = (income) => {
//     setFormData({
//       amount: income.amount,
//       source: income.source,
//       description: income.description || "",
//       date: income.date?.split("T")[0],
//       frequency: income.frequency || "one-time",
//     });

//     setEditingId(income.id);
//     setShowForm(true);
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this income?")) return;

//     const token = localStorage.getItem("token");

//     try {
//       await axiosInstance.delete(`/income/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchIncomes();
//     } catch (error) {
//       console.error("Error deleting income:", error);
//     }
//   };

//   const totalIncome = incomes.reduce(
//     (sum, inc) => sum + parseFloat(inc.amount || 0),
//     0,
//   );

//   return (
//     <div className="w-full">
//       <Navbar title="Income" />
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold">Income</h1>
//           <p className="text-gray-400 mt-1">
//             Total:{" "}
//             <span className="text-green-400 font-semibold">
//               ₹{totalIncome.toFixed(2)}
//             </span>
//           </p>
//         </div>

//         <button
//           onClick={() => setShowForm(!showForm)}
//           className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-medium"
//         >
//           {showForm ? "Cancel" : "+ Add Income"}
//         </button>
//       </div>

//       {/* Form */}
//       {showForm && (
//         <div className="mt-6 p-6 rounded-2xl bg-gray-900 border border-gray-800">
//           <h2 className="text-xl font-semibold">
//             {editingId ? "Edit Income" : "Add New Income"}
//           </h2>

//           <form onSubmit={handleSubmit} className="mt-5 space-y-4">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               {/* Amount */}
//               <div>
//                 <label className="text-sm text-gray-300">Amount *</label>
//                 <input
//                   type="number"
//                   step="0.01"
//                   placeholder="0.00"
//                   value={formData.amount}
//                   onChange={(e) =>
//                     setFormData({ ...formData, amount: e.target.value })
//                   }
//                   required
//                   className="mt-2 w-full px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-indigo-500"
//                 />
//               </div>

//               {/* Source */}
//               <div>
//                 <label className="text-sm text-gray-300">Source *</label>
//                 <select
//                   value={formData.source}
//                   onChange={(e) =>
//                     setFormData({ ...formData, source: e.target.value })
//                   }
//                   required
//                   className="mt-2 w-full px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-indigo-500"
//                 >
//                   <option value="">Select source</option>
//                   {sources.map((src) => (
//                     <option key={src} value={src}>
//                       {src}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Date */}
//               <div>
//                 <label className="text-sm text-gray-300">Date *</label>
//                 <input
//                   type="date"
//                   value={formData.date}
//                   onChange={(e) =>
//                     setFormData({ ...formData, date: e.target.value })
//                   }
//                   required
//                   className="mt-2 w-full px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-indigo-500"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* Frequency */}
//               <div>
//                 <label className="text-sm text-gray-300">Frequency</label>
//                 <select
//                   value={formData.frequency}
//                   onChange={(e) =>
//                     setFormData({ ...formData, frequency: e.target.value })
//                   }
//                   className="mt-2 w-full px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-indigo-500"
//                 >
//                   {frequencies.map((freq) => (
//                     <option key={freq.value} value={freq.value}>
//                       {freq.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Description */}
//               <div>
//                 <label className="text-sm text-gray-300">Description</label>
//                 <input
//                   type="text"
//                   placeholder="Optional description"
//                   value={formData.description}
//                   onChange={(e) =>
//                     setFormData({ ...formData, description: e.target.value })
//                   }
//                   className="mt-2 w-full px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-indigo-500"
//                 />
//               </div>
//             </div>

//             {/* Buttons */}
//             <div className="flex gap-3 pt-2">
//               <button
//                 type="submit"
//                 className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-medium"
//               >
//                 {editingId ? "Update" : "Add"} Income
//               </button>

//               <button
//                 type="button"
//                 onClick={resetForm}
//                 className="px-5 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 transition font-medium text-gray-200"
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Table */}
//       <div className="mt-8 p-6 rounded-2xl bg-gray-900 border border-gray-800">
//         {loading ? (
//           <p className="text-gray-400">Loading...</p>
//         ) : incomes.length === 0 ? (
//           <p className="text-gray-400">No income recorded yet</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="text-gray-400 text-sm border-b border-gray-800">
//                   <th className="py-3">Date</th>
//                   <th className="py-3">Source</th>
//                   <th className="py-3">Description</th>
//                   <th className="py-3">Frequency</th>
//                   <th className="py-3">Amount</th>
//                   <th className="py-3">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {incomes.map((income) => (
//                   <tr
//                     key={income.id}
//                     className="border-b border-gray-800 text-sm"
//                   >
//                     <td className="py-3 text-gray-300">
//                       {new Date(income.date).toLocaleDateString()}
//                     </td>

//                     <td className="py-3">
//                       <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
//                         {income.source}
//                       </span>
//                     </td>

//                     <td className="py-3 text-gray-300">
//                       {income.description || "-"}
//                     </td>

//                     <td className="py-3 text-gray-300">{income.frequency}</td>

//                     <td className="py-3 font-semibold text-green-400">
//                       ₹{parseFloat(income.amount).toFixed(2)}
//                     </td>

//                     <td className="py-3 flex gap-2">
//                       <button
//                         onClick={() => handleEdit(income)}
//                         className="px-3 py-1 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
//                         title="Edit"
//                       >
//                         ✏️
//                       </button>

//                       <button
//                         onClick={() => handleDelete(income.id)}
//                         className="px-3 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 transition"
//                         title="Delete"
//                       >
//                         🗑️
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../API/axiosInstance";
import Navbar from "../../components/common/Navbar";

export default function Income() {
  const [incomes, setIncomes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    amount: "",
    source: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    frequency: "one-time",
  });

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const sources = [
    "Salary",
    "Freelance",
    "Business",
    "Investment",
    "Bonus",
    "Gift",
    "Other",
  ];

  const frequencies = [
    { value: "one-time", label: "One Time" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "yearly", label: "Yearly" },
  ];

  useEffect(() => {
    fetchIncomes();
    // eslint-disable-next-line
  }, []);

  const fetchIncomes = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      const response = await axiosInstance.get("/income", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setIncomes(response.data || []);
    } catch (error) {
      console.error("Error fetching incomes:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      source: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
      frequency: "one-time",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      if (editingId) {
        await axiosInstance.put(`/income/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axiosInstance.post("/income", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      resetForm();
      fetchIncomes();
    } catch (error) {
      console.error("Error saving income:", error);
    }
  };

  const handleEdit = (income) => {
    setFormData({
      amount: income.amount,
      source: income.source,
      description: income.description || "",
      date: income.date?.split("T")[0],
      frequency: income.frequency || "one-time",
    });

    setEditingId(income.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this income?")) return;

    const token = localStorage.getItem("token");

    try {
      await axiosInstance.delete(`/income/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchIncomes();
    } catch (error) {
      console.error("Error deleting income:", error);
    }
  };

  const totalIncome = incomes.reduce(
    (sum, inc) => sum + parseFloat(inc.amount || 0),
    0,
  );

  // return (
  //   <div className="min-h-screen bg-gray-950 text-white">
  //     <div className="flex">
  //       <div className="flex-1">
  //         <Navbar title="Income" />

  //         <div className="px-3 py-4 sm:px-6 lg:px-10 lg:py-6">
  //           {/* Header Card */}
  //           <div className="mb-4 flex flex-col gap-3 rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:p-5">
  //             <div className="flex-1">
  //               <h2 className="text-lg font-bold text-white sm:text-xl lg:text-2xl">
  //                 Manage Income
  //               </h2>
  //               <p className="mt-1 text-sm text-gray-300 sm:text-base">
  //                 Total:{" "}
  //                 <span className="font-semibold text-green-400">
  //                   ₹{totalIncome.toFixed(2)}
  //                 </span>
  //               </p>
  //             </div>

  //             <button
  //               onClick={() => setShowForm(!showForm)}
  //               className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:w-auto sm:rounded-xl sm:px-5"
  //             >
  //               {showForm ? "Cancel" : "+ Add Income"}
  //             </button>
  //           </div>

  //           {/* Form */}
  //           {showForm && (
  //             <div className="mb-4 rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:mb-6 sm:rounded-2xl sm:p-5">
  //               <h3 className="mb-3 text-base font-semibold text-white sm:mb-4 sm:text-lg">
  //                 {editingId ? "Edit Income" : "Add New Income"}
  //               </h3>

  //               <form
  //                 onSubmit={handleSubmit}
  //                 className="space-y-3 sm:space-y-4"
  //               >
  //                 {/* Row 1: Amount, Source, Date */}
  //                 <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
  //                   {/* Amount */}
  //                   <div>
  //                     <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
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
  //                       className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
  //                     />
  //                   </div>

  //                   {/* Source */}
  //                   <div>
  //                     <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
  //                       Source *
  //                     </label>
  //                     <select
  //                       value={formData.source}
  //                       onChange={(e) =>
  //                         setFormData({ ...formData, source: e.target.value })
  //                       }
  //                       required
  //                       className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
  //                     >
  //                       <option value="">Select source</option>
  //                       {sources.map((src) => (
  //                         <option key={src} value={src}>
  //                           {src}
  //                         </option>
  //                       ))}
  //                     </select>
  //                   </div>

  //                   {/* Date */}
  //                   <div>
  //                     <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
  //                       Date *
  //                     </label>
  //                     <input
  //                       type="date"
  //                       value={formData.date}
  //                       onChange={(e) =>
  //                         setFormData({ ...formData, date: e.target.value })
  //                       }
  //                       required
  //                       className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
  //                     />
  //                   </div>
  //                 </div>

  //                 {/* Row 2: Frequency, Description */}
  //                 <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
  //                   {/* Frequency */}
  //                   <div>
  //                     <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
  //                       Frequency
  //                     </label>
  //                     <select
  //                       value={formData.frequency}
  //                       onChange={(e) =>
  //                         setFormData({
  //                           ...formData,
  //                           frequency: e.target.value,
  //                         })
  //                       }
  //                       className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
  //                     >
  //                       {frequencies.map((freq) => (
  //                         <option key={freq.value} value={freq.value}>
  //                           {freq.label}
  //                         </option>
  //                       ))}
  //                     </select>
  //                   </div>

  //                   {/* Description */}
  //                   <div>
  //                     <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
  //                       Description
  //                     </label>
  //                     <input
  //                       type="text"
  //                       placeholder="Optional description"
  //                       value={formData.description}
  //                       onChange={(e) =>
  //                         setFormData({
  //                           ...formData,
  //                           description: e.target.value,
  //                         })
  //                       }
  //                       className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
  //                     />
  //                   </div>
  //                 </div>

  //                 {/* Action Buttons */}
  //                 <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
  //                   <button
  //                     type="submit"
  //                     className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:w-auto sm:rounded-xl sm:px-5"
  //                   >
  //                     {editingId ? "Update" : "Add"} Income
  //                   </button>

  //                   <button
  //                     type="button"
  //                     onClick={resetForm}
  //                     className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-2.5 text-sm font-semibold text-gray-200 transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-700/40 sm:w-auto sm:rounded-xl sm:px-5"
  //                   >
  //                     Cancel
  //                   </button>
  //                 </div>
  //               </form>
  //             </div>
  //           )}

  //           {/* Income Display */}
  //           <div className="rounded-xl border border-gray-800 bg-gray-900 shadow-lg sm:rounded-2xl">
  //             {loading ? (
  //               <div className="p-8 text-center text-gray-300">Loading...</div>
  //             ) : incomes.length === 0 ? (
  //               <p className="p-8 text-center text-sm text-gray-400 sm:text-base">
  //                 No income recorded yet
  //               </p>
  //             ) : (
  //               <>
  //                 {/* Desktop Table View */}
  //                 <div className="hidden overflow-x-auto p-5 md:block">
  //                   <table className="w-full border-collapse text-left">
  //                     <thead className="isolate pointer-events-none bg-gray-950">
  //                       <tr className="border-b border-gray-800 text-sm">
  //                         <th className="py-3 font-semibold tracking-wide text-white">
  //                           Date
  //                         </th>
  //                         <th className="py-3 font-semibold tracking-wide text-white">
  //                           Source
  //                         </th>
  //                         <th className="py-3 font-semibold tracking-wide text-white">
  //                           Description
  //                         </th>
  //                         <th className="py-3 font-semibold tracking-wide text-white">
  //                           Frequency
  //                         </th>
  //                         <th className="py-3 font-semibold tracking-wide text-white">
  //                           Amount
  //                         </th>
  //                         <th className="py-3 font-semibold tracking-wide text-white">
  //                           Actions
  //                         </th>
  //                       </tr>
  //                     </thead>

  //                     <tbody>
  //                       {incomes.map((income) => (
  //                         <tr
  //                           key={income.id}
  //                           className="border-b border-gray-800 text-sm transition hover:bg-gray-800/40"
  //                         >
  //                           <td className="py-3 text-gray-200">
  //                             {new Date(income.date).toLocaleDateString()}
  //                           </td>

  //                           <td className="py-3">
  //                             <span className="inline-block rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
  //                               {income.source}
  //                             </span>
  //                           </td>

  //                           <td className="py-3 text-gray-300">
  //                             {income.description || "-"}
  //                           </td>

  //                           <td className="py-3 text-gray-300">
  //                             {income.frequency}
  //                           </td>

  //                           <td className="py-3 font-semibold text-green-400">
  //                             ₹{parseFloat(income.amount).toFixed(2)}
  //                           </td>

  //                           <td className="py-3">
  //                             <div className="flex items-center gap-2">
  //                               <button
  //                                 className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-gray-200 transition hover:bg-gray-800"
  //                                 onClick={() => handleEdit(income)}
  //                                 title="Edit"
  //                               >
  //                                 ✏️ Edit
  //                               </button>

  //                               <button
  //                                 className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-red-300 transition hover:bg-red-600/20"
  //                                 onClick={() => handleDelete(income.id)}
  //                                 title="Delete"
  //                               >
  //                                 🗑️ Delete
  //                               </button>
  //                             </div>
  //                           </td>
  //                         </tr>
  //                       ))}
  //                     </tbody>
  //                   </table>
  //                 </div>

  //                 {/* Mobile Card View */}
  //                 <div className="divide-y divide-gray-800 md:hidden">
  //                   {incomes.map((income) => (
  //                     <div
  //                       key={income.id}
  //                       className="p-4 transition hover:bg-gray-800/40"
  //                     >
  //                       <div className="mb-3 flex items-start justify-between">
  //                         <div className="flex-1">
  //                           <div className="mb-1 flex flex-wrap items-center gap-2">
  //                             <span className="inline-block rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-0.5 text-xs font-semibold text-green-400">
  //                               {income.source}
  //                             </span>
  //                             <span className="text-xs text-gray-400">
  //                               {new Date(income.date).toLocaleDateString()}
  //                             </span>
  //                           </div>
  //                           <p className="mb-1 text-xs text-gray-400">
  //                             {income.frequency}
  //                           </p>
  //                           <p className="text-sm text-gray-300">
  //                             {income.description || "No description"}
  //                           </p>
  //                         </div>
  //                         <div className="ml-3 text-right">
  //                           <p className="text-lg font-bold text-green-400">
  //                             ₹{parseFloat(income.amount).toFixed(2)}
  //                           </p>
  //                         </div>
  //                       </div>

  //                       <div className="flex gap-2">
  //                         <button
  //                           className="flex-1 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-xs font-semibold text-gray-200 transition hover:bg-gray-800"
  //                           onClick={() => handleEdit(income)}
  //                         >
  //                           ✏️ Edit
  //                         </button>

  //                         <button
  //                           className="flex-1 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-600/20"
  //                           onClick={() => handleDelete(income.id)}
  //                         >
  //                           🗑️ Delete
  //                         </button>
  //                       </div>
  //                     </div>
  //                   ))}
  //                 </div>
  //               </>
  //             )}
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex flex-col">
        <Navbar title="Income" />

        <div className="flex-1 px-3 py-4 sm:px-6 lg:px-10 lg:py-6">
          {/* Header Card */}
          <div className="mb-4 flex flex-col gap-3 rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:p-5">
            <div className="flex-1">
              <h2 className="text-lg font-bold text-white sm:text-xl lg:text-2xl">
                Manage Income
              </h2>
              <p className="mt-1 text-sm text-gray-300 sm:text-base">
                Total:{" "}
                <span className="font-semibold text-green-400">
                  ₹{totalIncome.toFixed(2)}
                </span>
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:w-auto sm:rounded-xl sm:px-5"
            >
              {showForm ? "Cancel" : "+ Add Income"}
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="mb-4 rounded-xl border border-gray-800 bg-gray-900 p-4 shadow-lg sm:mb-6 sm:rounded-2xl sm:p-5">
              <h3 className="mb-3 text-base font-semibold text-white sm:mb-4 sm:text-lg">
                {editingId ? "Edit Income" : "Add New Income"}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                {/* Row 1: Amount, Source, Date */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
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

                  {/* Source */}
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                      Source *
                    </label>
                    <select
                      value={formData.source}
                      onChange={(e) =>
                        setFormData({ ...formData, source: e.target.value })
                      }
                      required
                      className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
                    >
                      <option value="">Select source</option>
                      {sources.map((src) => (
                        <option key={src} value={src}>
                          {src}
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

                {/* Row 2: Frequency, Description */}
                <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
                  {/* Frequency */}
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-300 sm:text-sm">
                      Frequency
                    </label>
                    <select
                      value={formData.frequency}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          frequency: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 sm:rounded-xl"
                    >
                      {frequencies.map((freq) => (
                        <option key={freq.value} value={freq.value}>
                          {freq.label}
                        </option>
                      ))}
                    </select>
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
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:w-auto sm:rounded-xl sm:px-5"
                  >
                    {editingId ? "Update" : "Add"} Income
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

          {/* Income Display */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 shadow-lg sm:rounded-2xl">
            {loading ? (
              <div className="p-8 text-center text-gray-300">Loading...</div>
            ) : incomes.length === 0 ? (
              <p className="p-8 text-center text-sm text-gray-400 sm:text-base">
                No income recorded yet
              </p>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="hidden overflow-x-auto p-5 lg:block">
                  <table className="w-full border-collapse text-left">
                    <thead className="bg-gray-950">
                      <tr className="border-b border-gray-800 text-sm">
                        <th className="py-3 font-semibold tracking-wide text-white">
                          Date
                        </th>
                        <th className="py-3 font-semibold tracking-wide text-white">
                          Source
                        </th>
                        <th className="py-3 font-semibold tracking-wide text-white">
                          Description
                        </th>
                        <th className="py-3 font-semibold tracking-wide text-white">
                          Frequency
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
                      {incomes.map((income) => (
                        <tr
                          key={income.id}
                          className="border-b border-gray-800 text-sm transition hover:bg-gray-800/40"
                        >
                          <td className="py-3 text-gray-200">
                            {new Date(income.date).toLocaleDateString()}
                          </td>

                          <td className="py-3">
                            <span className="inline-block rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                              {income.source}
                            </span>
                          </td>

                          <td className="py-3 text-gray-300">
                            {income.description || "-"}
                          </td>

                          <td className="py-3 text-gray-300">
                            {income.frequency}
                          </td>

                          <td className="py-3 font-semibold text-green-400">
                            ₹{parseFloat(income.amount).toFixed(2)}
                          </td>

                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <button
                                className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-gray-200 transition hover:bg-gray-800"
                                onClick={() => handleEdit(income)}
                                title="Edit"
                              >
                                ✏️ Edit
                              </button>

                              <button
                                className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs font-semibold text-red-300 transition hover:bg-red-600/20"
                                onClick={() => handleDelete(income.id)}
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
                <div className="divide-y divide-gray-800 lg:hidden">
                  {incomes.map((income) => (
                    <div
                      key={income.id}
                      className="p-4 transition hover:bg-gray-800/40"
                    >
                      <div className="mb-3 flex items-start justify-between">
                        <div className="flex-1">
                          <div className="mb-1 flex flex-wrap items-center gap-2">
                            <span className="inline-block rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-0.5 text-xs font-semibold text-green-400">
                              {income.source}
                            </span>
                            <span className="text-xs text-gray-400">
                              {new Date(income.date).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="mb-1 text-xs text-gray-400">
                            {income.frequency}
                          </p>
                          <p className="text-sm text-gray-300">
                            {income.description || "No description"}
                          </p>
                        </div>
                        <div className="ml-3 text-right">
                          <p className="text-lg font-bold text-green-400">
                            ₹{parseFloat(income.amount).toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          className="flex-1 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-xs font-semibold text-gray-200 transition hover:bg-gray-800"
                          onClick={() => handleEdit(income)}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          className="flex-1 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-600/20"
                          onClick={() => handleDelete(income.id)}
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
  );
}
