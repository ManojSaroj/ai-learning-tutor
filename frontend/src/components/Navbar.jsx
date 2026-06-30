import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-20">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500 text-lg font-bold">
            AI
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-slate-100">
              AI Learning Tutor
            </span>
            <span className="text-xs text-slate-400">
              Personalized study companion
            </span>
          </div>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {user && (
            <>
              <span className="hidden md:block text-xs text-slate-300">
                Hi, <span className="font-medium">{user.name}</span>
              </span>

              {/* Main nav links */}
              <div className="hidden sm:flex items-center gap-2 text-xs">
                <Link
                  to="/dashboard"
                  className={`px-3 py-1.5 rounded-full border ${
                    isActive("/dashboard")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  Dashboard
                </Link>

                <Link
                  to="/tutor"
                  className={`px-3 py-1.5 rounded-full border ${
                    isActive("/tutor")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  Tutor
                </Link>

                {/* Exam pages */}
                <Link
                  to="/jee"
                  className={`px-3 py-1.5 rounded-full border ${
                    isActive("/jee")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  JEE
                </Link>

                <Link
                  to="/neet"
                  className={`px-3 py-1.5 rounded-full border ${
                    isActive("/neet")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  NEET
                </Link>

                <Link
                  to="/boards"
                  className={`px-3 py-1.5 rounded-full border ${
                    isActive("/boards")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  Boards
                </Link>

                <Link
                  to="/engineering"
                  className={`px-3 py-1.5 rounded-full border ${
                    isActive("/engineering")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  Engg
                </Link>
                <Link
                  to="/quiz"
                  className={`px-3 py-1.5 rounded-full border text-xs ${
                    isActive("/quiz")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  Quiz
                </Link>
                <Link
                  to="/summarizer"
                  className={`px-3 py-1.5 rounded-full border text-xs ${
                    isActive("/summarizer")
                      ? "border-indigo-400 text-indigo-300 bg-indigo-500/10"
                      : "border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-indigo-300"
                  }`}
                >
                  Summarizer
                </Link>

              </div>
            </>
          )}

          {/* Auth buttons */}
          {user ? (
            <button
              onClick={logout}
              className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-100"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="text-xs sm:text-sm px-3 py-1.5 rounded-full border border-slate-600 hover:border-indigo-400 text-slate-100"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
