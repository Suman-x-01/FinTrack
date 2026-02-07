import { Routes, Route } from "react-router-dom";

import Login from "./Pages/Auth/Login";
import SignUp from "./Pages/Auth/Signup";

import DashboardLayout from "./Layout/DashboardLayout";

import Dashboard from "./Pages/Dashboard/Dashboard";
import Expenses from "./Pages/Expense/Expenses";
import Income from "./Pages/Income/Income";
import Budgets from "./Pages/Budgets/Budgets";
import TransactionHistory from "./pages/History/TransactionHistory";

function App() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Dashboard Routes (with Sidebar) */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/income" element={<Income />} />
        <Route path="/budgets" element={<Budgets />} />
        <Route path="/history" element={<TransactionHistory />} />
      </Route>
    </Routes>
  );
}

export default App;
