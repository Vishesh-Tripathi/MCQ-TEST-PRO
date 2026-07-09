import { NavLink } from "react-router-dom";
import { FiGrid, FiFolder, FiArrowLeftCircle } from "react-icons/fi";
import { cn } from "../../utils/cn";

const links = [
  { to: "/admin", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/admin/groups", label: "Question Groups", icon: FiFolder, end: false },
];

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:block">
      <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-6 font-display font-bold text-slate-800">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 text-sm text-white">
          Q
        </span>
        Admin Panel
      </div>
      <nav className="flex flex-col gap-1 p-4">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                isActive ? "bg-violet-50 text-violet-700" : "text-slate-600 hover:bg-slate-50"
              )
            }
          >
            <Icon /> {label}
          </NavLink>
        ))}
        <NavLink
          to="/"
          className="mt-4 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-50"
        >
          <FiArrowLeftCircle /> Back to site
        </NavLink>
      </nav>
    </aside>
  );
}
