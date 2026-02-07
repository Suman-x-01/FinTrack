import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Common/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Right Side Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
