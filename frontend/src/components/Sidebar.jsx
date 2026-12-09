import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/student", label: "Students", icon: "🎓" },
  { to: "/chatbot", label: "AI Chatbot", icon: "🤖" },
  { to: "/register", label: "Register", icon: "📝" },
  { to: "/login", label: "Login", icon: "🔐" },
  { to: "/setting", label: "Settings", icon: "⚙️" },
  { to: "/about", label: "About", icon: "ℹ️" },
  { to: "/Crash", label: "Crash Test", icon: "🧪" },
];

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <aside className="w-56 bg-slate-900 text-slate-200 p-4 flex flex-col min-h-screen flex-shrink-0 border-r border-slate-800">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-3 mb-3">
        Navigation
      </h2>

      <div className="flex flex-col gap-1.5">
        {navItems.map((item) => {
          const isActive =
            pathname.toLowerCase() === item.to.toLowerCase();
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95 ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-950/40"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-1"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
