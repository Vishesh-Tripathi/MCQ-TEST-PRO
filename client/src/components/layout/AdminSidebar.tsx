import { NavLink } from "react-router-dom";
import { FiGrid, FiFolder, FiUsers, FiArrowLeftCircle } from "react-icons/fi";
import { cn } from "../../utils/cn";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Logo } from "../ui/Logo";

const links = [
  { to: "/admin", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/admin/groups", label: "Question Groups", icon: FiFolder, end: false },
  { to: "/admin/users", label: "Users", icon: FiUsers, end: false },
];

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 md:block">
      <div className="flex h-16 items-center justify-between gap-2 border-b border-slate-200 px-6 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Logo size="sm" linkTo="/admin" showText={false} />
          <span className="font-display font-bold text-slate-800 dark:text-slate-100">
            Admin Panel
          </span>
        </div>
        <ThemeToggle />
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
                isActive
                  ? "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                  : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
              )
            }
          >
            <Icon /> {label}
          </NavLink>
        ))}
        <NavLink
          to="/"
          className="mt-4 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900"
        >
          <FiArrowLeftCircle /> Back to site
        </NavLink>
      </nav>
    </aside>
  );
}
