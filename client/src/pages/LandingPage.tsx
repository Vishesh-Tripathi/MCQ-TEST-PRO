import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiPlay,
  FiEdit3,
  FiZap,
  FiClock,
  FiBarChart2,
  FiSmartphone,
  FiShield,
  FiArrowRight,
} from "react-icons/fi";
import heroImage from "../assets/hero.png";
import { fetchGroups } from "../api/groups";
import type { QuestionGroup } from "../types";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { GroupCard } from "../components/quiz/GroupCard";
import { EmptyState } from "../components/ui/EmptyState";
import { Spinner } from "../components/ui/Spinner";
import { PremiumSection } from "../components/home/PremiumSection";
import { Testimonials } from "../components/home/Testimonials";
import { Faq } from "../components/home/Faq";

const features = [
  { icon: FiEdit3, title: "Unlimited Practice", desc: "Work through unlimited MCQs at your own pace across every topic." },
  { icon: FiClock, title: "Real Exam Environment", desc: "Timed mock tests that mirror the pressure of the real thing." },
  { icon: FiZap, title: "Instant Feedback", desc: "See the correct answer and explanation the moment you answer." },
  { icon: FiBarChart2, title: "Performance Analytics", desc: "Track accuracy, scores, and progress across every attempt." },
  { icon: FiSmartphone, title: "Mobile Friendly", desc: "A smooth experience whether you're on desktop, tablet, or phone." },
  { icon: FiShield, title: "Secure Platform", desc: "Your account and progress are protected end to end." },
];

export default function LandingPage() {
  const [groups, setGroups] = useState<QuestionGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGroups()
      .then((data) => setGroups(data.slice(0, 6)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 dark:from-slate-950 dark:via-slate-950 dark:to-violet-950/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
              Practice smarter. Test with confidence.
            </span>
            <h1 className="font-display mt-4 text-4xl font-extrabold leading-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
              Master any subject with{" "}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                interactive MCQs
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-slate-600 dark:text-slate-300">
              Practice unlimited questions with instant feedback, or simulate the real exam with timed mock tests.
              Built for students, coaching centers, and lifelong learners.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/groups">
                <Button size="lg" icon={<FiEdit3 />}>
                  Start Practicing
                </Button>
              </Link>
              <Link to="/groups">
                <Button size="lg" variant="secondary" icon={<FiPlay />}>
                  Take Mock Test
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center"
          >
            <img src={heroImage} alt="" className="animate-float w-64 drop-shadow-2xl sm:w-80" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">
            Everything you need to ace your exam
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">
            A complete practice and testing platform, built for real results.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white">
                <Icon size={20} />
              </div>
              <h3 className="font-display mt-4 font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Quiz groups */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">
                Ongoing quiz groups
              </h2>
              <p className="mt-2 text-slate-500 dark:text-slate-400">Jump into a topic and start practicing right away.</p>
            </div>
            <Link
              to="/groups"
              className="hidden items-center gap-1 text-sm font-semibold text-violet-700 dark:text-violet-400 sm:flex"
            >
              View all <FiArrowRight />
            </Link>
          </div>

          <div className="mt-10">
            {loading ? (
              <div className="flex justify-center py-16">
                <Spinner className="h-8 w-8 text-violet-600" />
              </div>
            ) : groups.length === 0 ? (
              <EmptyState title="No quiz groups yet" description="Check back soon — new question banks are added regularly." />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {groups.map((group) => (
                  <GroupCard key={group._id} group={group} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <PremiumSection />
      <Testimonials />
      <Faq />

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Card className="flex flex-col items-center gap-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 p-10 text-center text-white sm:p-14">
          <h2 className="font-display text-3xl font-bold">Ready to put your knowledge to the test?</h2>
          <p className="max-w-xl text-violet-100">
            Create your free account and start practicing across dozens of quiz groups today.
          </p>
          <Link to="/register">
            <Button variant="secondary" size="lg" className="mt-2 text-violet-700">
              Get Started Free
            </Button>
          </Link>
        </Card>
      </section>
    </div>
  );
}
