import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheck, FiUploadCloud, FiLock, FiZap, FiArrowRight } from "react-icons/fi";

const FEATURES = [
  "Upload your own Excel question bank — the same PDF or sheet you already study from",
  "Practice it like the real exam with timed mock tests and instant feedback",
  "Your banks stay private — only you can see and practice them",
  "Create unlimited question groups, organized however you like",
];

export function PremiumSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 p-10 text-white sm:p-14"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-violet-200 backdrop-blur">
              <FiZap /> Premium
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Have your own question PDF? <br />
              Practice it like the real exam.
            </h2>
            <p className="mt-4 max-w-md text-slate-300">
              Don&apos;t worry &mdash; use your own questions to practice. Upload the exact PDF or spreadsheet
              you already study from and we&apos;ll turn it into a private, exam-ready practice bank in minutes.
            </p>
            <Link
              to="/premium"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition-transform hover:scale-[1.03]"
            >
              Go Premium <FiArrowRight />
            </Link>
          </div>

          <div className="grid gap-4">
            {FEATURES.map((feature) => (
              <div key={feature} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 backdrop-blur">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                  <FiCheck size={14} />
                </span>
                <span className="text-sm text-slate-200">{feature}</span>
              </div>
            ))}
            <div className="flex items-center gap-4 pt-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <FiUploadCloud /> .xlsx / .xls supported
              </span>
              <span className="flex items-center gap-1.5">
                <FiLock /> Always private
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
