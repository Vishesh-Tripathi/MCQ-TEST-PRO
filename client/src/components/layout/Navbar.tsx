import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiUser, FiLogOut, FiGrid, FiStar } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../ui/Button";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Logo } from "../ui/Logo";
import { cn } from "../../utils/cn";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/groups", label: "Browse Quizzes" },
];

export function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo size="md" />

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-violet-700 dark:text-violet-400"
                    : "text-slate-600 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-400"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          {user && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-violet-700 dark:text-violet-400"
                    : "text-slate-600 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-400"
                )
              }
            >
              Dashboard
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-violet-700 dark:text-violet-400"
                    : "text-slate-600 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-400"
                )
              }
            >
              <FiGrid /> Admin
            </NavLink>
          )}
          {user?.role !== "admin" && (
            <NavLink
              to="/premium"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-violet-700 dark:text-violet-400"
                    : user?.isPremium
                      ? "text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                      : "text-slate-600 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-400"
                )
              }
            >
              <FiStar /> {user?.isPremium ? "Premium" : "Go Premium"}
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {user ? (
            <>
              <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <FiUser className="text-violet-600 dark:text-violet-400" /> {user.name}
              </span>
              <Button variant="ghost" size="sm" icon={<FiLogOut />} onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-600 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-400"
              >
                Login
              </Link>
              <Button size="sm" onClick={() => navigate("/register")}>
                Get Started
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
                >
                  Dashboard
                </Link>
              )}
              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
                >
                  Admin
                </Link>
              )}
              {user?.role !== "admin" && (
                <Link
                  to="/premium"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-900",
                    user?.isPremium ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-300"
                  )}
                >
                  <FiStar /> {user?.isPremium ? "Premium" : "Go Premium"}
                </Link>
              )}
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                {user ? (
                  <Button variant="secondary" size="sm" icon={<FiLogOut />} onClick={handleLogout}>
                    Logout
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setOpen(false);
                        navigate("/login");
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        setOpen(false);
                        navigate("/register");
                      }}
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
