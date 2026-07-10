// import { Link } from "react-router-dom";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";
import { Logo } from "../ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2">
            <Logo size="sm" showText={true} />
            <p className="mt-3 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Practice smarter and test yourself with real exam conditions across dozens of topics.
            </p>
            <div className="mt-4 flex gap-3 text-slate-400 dark:text-slate-500">
              <FiGithub className="cursor-pointer hover:text-violet-600 dark:hover:text-violet-400" />
              <FiTwitter className="cursor-pointer hover:text-violet-600 dark:hover:text-violet-400" />
              <FiLinkedin className="cursor-pointer hover:text-violet-600 dark:hover:text-violet-400" />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Legal</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
          &copy; {new Date().getFullYear()} Braintico. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
