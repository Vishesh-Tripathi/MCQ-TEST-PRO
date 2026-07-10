import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { Card } from "../ui/Card";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "UPSC Aspirant",
    quote:
      "I uploaded my own previous-year question PDF and the mock test felt exactly like the real exam. My accuracy jumped within two weeks.",
  },
  {
    name: "Rohan Mehta",
    role: "B.Tech CSE Student",
    quote:
      "The instant feedback in practice mode helped me understand my mistakes right away instead of waiting for results the next day.",
  },
  {
    name: "Ananya Iyer",
    role: "SSC CGL Aspirant",
    quote:
      "Finally a platform where I can practice with my own question bank instead of someone else's random questions.",
  },
  {
    name: "Karan Verma",
    role: "GATE Aspirant",
    quote:
      "The timed mock tests with mark-for-review and a question navigator made exam day feel completely familiar.",
  },
  {
    name: "Sneha Reddy",
    role: "NEET Aspirant",
    quote: "Clean interface, real exam simulation, and my own private practice sets. Exactly what I needed.",
  },
  {
    name: "Arjun Nair",
    role: "Banking Exam Aspirant",
    quote: "Uploading my Excel sheet took two minutes and I had a full mock test ready instantly.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export function Testimonials() {
  return (
    <section className="bg-white py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">
            Loved by aspirants across India
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">
            A few words from people practicing with their own question banks.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            >
              <Card className="flex h-full flex-col p-6">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <FiStar key={s} fill="currentColor" size={14} />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm text-slate-600 dark:text-slate-300">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-500 text-xs font-semibold text-white">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.name}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{t.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
