import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import { cn } from "../../utils/cn";

const FAQS = [
  {
    q: "Is Braintico free to use?",
    a: "Yes. Browsing quiz groups and practicing them in Practice or Mock mode is completely free. Premium only adds the ability to upload and manage your own private question banks.",
  },
  {
    q: "How do I get Premium access?",
    a: "Request it from the Premium page — we review requests and email you once it's approved. There's no payment info to enter right now.",
  },
  {
    q: "What Excel format do you support for uploads?",
    a: ".xlsx and .xls files with the columns Topic, Difficulty Level, Question Text, Answer Choice 1-4, Correct Answer, and an optional Explanation column.",
  },
  {
    q: "Are my uploaded questions private?",
    a: "Yes. Question banks you create are private by default and never appear in the public Browse Quizzes page — only you can see and practice them.",
  },
  {
    q: "How realistic are the mock tests?",
    a: "Mock tests use a countdown timer, mark-for-review, a question navigator, and withhold feedback until you submit — the same conditions as a real exam.",
  },
  {
    q: "Can I retry a quiz?",
    a: "Yes, retry any quiz group as many times as you like in either Practice or Mock mode — every attempt is saved to your dashboard.",
  },
  {
    q: "Is my data secure?",
    a: "Passwords are hashed, accounts are verified by email OTP, and your private question banks are never visible to other users, including other premium users.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400">Everything you need to know before you start practicing.</p>
      </div>

      <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {FAQS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="font-medium text-slate-800 dark:text-slate-100">{item.q}</span>
                <FiChevronDown
                  className={cn(
                    "shrink-0 text-slate-400 transition-transform dark:text-slate-500",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-4 text-sm text-slate-500 dark:text-slate-400">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
