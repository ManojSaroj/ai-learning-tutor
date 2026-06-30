import { Link, useLocation } from "react-router-dom";

const navItems = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/tutor", label: "Tutor" },
  { path: "/quiz", label: "Quiz" },
  { path: "/summarizer", label: "Summarizer" },
  { path: "/jee", label: "JEE" },
  { path: "/neet", label: "NEET" },
  { path: "/boards", label: "Boards" },
  { path: "/engineering", label: "Engineering" },
];

const MainLayout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Sidebar (hidden on very small screens) */}
      <aside className="hidden md:block w-56 border-r border-slate-800 bg-slate-950/90">
        <div className="px-4 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Navigation
        </div>
        <nav className="px-2 space-y-1 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-3 py-2 rounded-lg ${
                isActive(item.path)
                  ? "bg-indigo-500/20 text-indigo-200 border border-indigo-400"
                  : "text-slate-300 hover:bg-slate-900 hover:text-indigo-200 border border-transparent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1">{children}</main>
    </div>
  );
};

export default MainLayout;
