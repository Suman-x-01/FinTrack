import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function Navbar({ title }) {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="w-full px-4 py-4 sm:px-6 lg:px-10">
      <nav className="relative w-full rounded-3xl border border-gray-800/50 bg-gradient-to-r from-gray-900 via-gray-900 to-indigo-950 px-6 py-4 shadow-2xl backdrop-blur-xl">
        {/* Outer glow effect */}
        <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-20 blur-xl"></div>

        {/* Inner glow effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none"></div>

        <div className="relative flex items-center justify-between">
          {/* Title with gradient */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block w-1 h-8 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full shadow-lg shadow-indigo-500/50"></div>
            <h1 className="bg-gradient-to-r from-white via-indigo-100 to-indigo-200 bg-clip-text text-xl font-bold text-transparent sm:text-2xl tracking-tight drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              {title}
            </h1>
          </div>

          {/* Right Side */}
          {user && (
            <div className="flex items-center gap-4">
              {/* User Welcome Badge */}
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 px-4 py-2 border border-indigo-500/30 backdrop-blur-sm shadow-[0_0_20px_rgba(99,102,241,0.15)]">
                <div className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.6)]"></div>
                <span className="text-sm text-gray-300">
                  <span className="font-semibold bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(99,102,241,0.3)]">
                    {user.name || "User"}
                  </span>
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-red-700 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(220,38,38,0.3)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(220,38,38,0.5)] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500/40"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  Logout
                </span>
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

                {/* Button glow effect */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70 -z-10"></div>
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
