import { Link } from "react-router-dom";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2">
            <Link to="/" className="font-display flex items-center gap-2 text-lg font-extrabold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 text-sm text-white">
                Q
              </span>
              <span className="bg-gradient-to-r from-violet-700 to-fuchsia-600 bg-clip-text text-transparent">
                MCQ Test Pro
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-slate-500">
              Practice smarter and test yourself with real exam conditions across dozens of topics.
            </p>
            <div className="mt-4 flex gap-3 text-slate-400">
              <FiGithub className="cursor-pointer hover:text-violet-600" />
              <FiTwitter className="cursor-pointer hover:text-violet-600" />
              <FiLinkedin className="cursor-pointer hover:text-violet-600" />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Legal</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} MCQ Test Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
