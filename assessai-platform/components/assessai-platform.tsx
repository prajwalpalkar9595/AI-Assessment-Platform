"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  Flame,
  GraduationCap,
  Grid3X3,
  Headphones,
  Home,
  LayoutDashboard,
  LineChart,
  LockKeyhole,
  Menu,
  MessageCircleMore,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  UploadCloud,
  UsersRound,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart as ReLineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  accuracyData,
  AppView,
  examQuestions,
  leaderboard,
  performanceData,
  QuestionStatus,
  subjectData,
  tests,
} from "@/data/mock-data";

const ease = [0.22, 1, 0.36, 1] as const;

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const avatarColors = [
  "bg-violet-100 text-violet-600",
  "bg-sky-100 text-sky-600",
  "bg-emerald-100 text-emerald-600",
  "bg-amber-100 text-amber-600",
];

export function AssessAiPlatform() {
  const [isApp, setIsApp] = useState(false);
  const [view, setView] = useState<AppView>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(tests[0]);
  const [result, setResult] = useState({ correct: 8, wrong: 2, skipped: 2, score: 30 });

  function enterApp() {
    setIsApp(true);
    setView("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startExam(test = tests[0]) {
    setSelectedTest(test);
    setView("exam");
    setSidebarOpen(false);
  }

  function finishExam(nextResult: typeof result) {
    setResult(nextResult);
    setView("result");
  }

  if (!isApp) {
    return <LandingPage onEnter={enterApp} />;
  }

  if (view === "exam") {
    return <TestEngine title={selectedTest.title} onExit={() => setView("tests")} onSubmit={finishExam} />;
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <Sidebar view={view} onChange={setView} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-[248px]">
        <Topbar onMenu={() => setSidebarOpen(true)} onLanding={() => setIsApp(false)} />
        <main className="px-4 pb-10 pt-5 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease }}
            >
              {view === "dashboard" && <StudentDashboard onStart={startExam} onNavigate={setView} />}
              {view === "tests" && <TestLibrary onStart={startExam} />}
              {view === "analytics" && <AnalyticsPage />}
              {view === "leaderboard" && <LeaderboardPage />}
              {view === "admin" && <AdminPage />}
              {view === "result" && <ResultPage result={result} onNavigate={setView} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function LandingPage({ onEnter }: { onEnter: () => void }) {
  const features = [
    { icon: BrainCircuit, title: "AI performance coach", text: "Know exactly where you lose marks and what to practice next.", color: "text-violet-600 bg-violet-50" },
    { icon: Target, title: "Adaptive practice", text: "Every drill calibrates itself to your pace, level, and target exam.", color: "text-sky-600 bg-sky-50" },
    { icon: BarChart3, title: "Decision-grade analytics", text: "From topic accuracy to time behavior, see the patterns behind scores.", color: "text-emerald-600 bg-emerald-50" },
    { icon: ShieldCheck, title: "Exam-ready testing", text: "Timed simulations, rank lists, anti-cheating hooks, and live cohorts.", color: "text-orange-600 bg-orange-50" },
  ];

  return (
    <div className="overflow-hidden bg-white text-ink">
      <section className="aurora grid-surface relative min-h-[760px]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-brand-600">Platform</a>
            <a href="#analytics" className="transition hover:text-brand-600">AI Analytics</a>
            <a href="#pricing" className="transition hover:text-brand-600">Pricing</a>
            <a href="#faq" className="transition hover:text-brand-600">Resources</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onEnter} className="hidden px-2 text-sm font-bold text-slate-700 sm:block">Log in</button>
            <button onClick={onEnter} className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800">
              Get started
            </button>
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-24 lg:pt-20">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3.5 py-2 text-xs font-bold text-brand-600 shadow-sm">
              <Sparkles size={15} />
              Intelligence for every learning decision
            </div>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.07] tracking-[-0.055em] text-slate-900 sm:text-6xl xl:text-7xl">
              Turn every test into a <span className="bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">smarter next step.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base font-medium leading-7 text-slate-600 sm:text-lg">
              AssessAI brings testing, adaptive practice, and actionable AI coaching into one focused learning system built for serious progress.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={onEnter} className="group flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-glow transition hover:-translate-y-1 hover:bg-brand-600">
                Explore learner dashboard <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </button>
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-sky-200 hover:bg-white">
                <Play size={16} className="fill-brand-500 text-brand-500" /> Watch product tour
              </button>
            </div>
            <div className="mt-10 flex flex-wrap gap-5 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-mint-500" /> Free practice plan</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-mint-500" /> No credit card required</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-mint-500" /> Institute-ready</span>
            </div>
          </motion.div>
          <HeroDashboard />
        </div>
      </section>

      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-slate-100 px-5 py-7 sm:grid-cols-4 sm:divide-y-0">
          {[
            ["180K+", "active learners"],
            ["4.8M", "questions attempted"],
            ["92%", "weekly retention"],
            ["14.2%", "average score lift"],
          ].map(([value, label]) => (
            <div key={label} className="px-4 py-3 text-center">
              <div className="text-2xl font-black tracking-tight text-slate-900">{value}</div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading kicker="A complete learning loop" title="From attempt to improvement, nothing gets lost." text="Give learners clarity after every test and give educators a live view of where support matters." />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group rounded-[28px] border border-slate-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-2 hover:border-sky-100"
            >
              <div className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", feature.color)}>
                <feature.icon size={21} />
              </div>
              <h3 className="mt-8 text-base font-extrabold text-slate-900">{feature.title}</h3>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-500">{feature.text}</p>
              <button className="mt-6 flex items-center gap-1.5 text-xs font-extrabold text-brand-600">
                Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="analytics" className="bg-slate-950 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-2 text-xs font-bold text-sky-300">
              <BrainCircuit size={15} /> AI analytics engine
            </div>
            <h2 className="mt-6 text-4xl font-black tracking-[-0.04em] sm:text-5xl">Useful insight, not another data dump.</h2>
            <p className="mt-5 max-w-xl text-base font-medium leading-7 text-slate-400">
              AssessAI reads accuracy, speed, confidence, difficulty, and consistency together. Learners see a crisp plan. Educators see intervention signals.
            </p>
            <div className="mt-8 space-y-4">
              {["Detect topic gaps before they become score ceilings", "Forecast exam readiness from recent behavior", "Generate a daily practice path for each learner"].map((text) => (
                <div key={text} className="flex items-center gap-3 text-sm font-bold text-slate-200">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300"><Check size={14} /></div>
                  {text}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur sm:p-6">
            <AiInsightPanel dark />
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading kicker="Simple plans" title="Start focused. Scale when the cohort grows." text="A clean path for self-study, advanced prep, and institute operations." />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 lg:grid-cols-3">
          {[
            { name: "Starter", price: "Free", desc: "For curious learners building a rhythm.", cta: "Start free", features: ["Weekly practice tests", "Core performance dashboard", "Basic recommendations"] },
            { name: "Scholar", price: "₹499", suffix: "/mo", desc: "For serious exam prep and faster progress.", cta: "Try Scholar", features: ["Unlimited adaptive tests", "AI coach and predictions", "Advanced topic analytics"], featured: true },
            { name: "Institute", price: "Custom", desc: "For coaching teams, schools, and colleges.", cta: "Talk to sales", features: ["Batches and faculty roles", "Live tests and rank lists", "Custom reports and integrations"] },
          ].map((plan) => (
            <div key={plan.name} className={cn("relative rounded-[28px] border p-7", plan.featured ? "border-brand-500 bg-slate-950 text-white shadow-xl" : "border-slate-200 bg-white")}>
              {plan.featured && <span className="absolute right-5 top-5 rounded-full bg-brand-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider">Most popular</span>}
              <h3 className="text-sm font-black uppercase tracking-[0.14em] text-brand-500">{plan.name}</h3>
              <div className="mt-6 flex items-end gap-1"><span className="text-4xl font-black tracking-tight">{plan.price}</span><span className="mb-1 text-sm font-bold text-slate-400">{plan.suffix}</span></div>
              <p className={cn("mt-3 text-sm font-medium leading-6", plan.featured ? "text-slate-400" : "text-slate-500")}>{plan.desc}</p>
              <button onClick={onEnter} className={cn("mt-7 w-full rounded-full px-4 py-3 text-sm font-extrabold transition hover:-translate-y-0.5", plan.featured ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-800")}>{plan.cta}</button>
              <div className="mt-7 space-y-3">
                {plan.features.map((feature) => <div key={feature} className="flex items-center gap-2 text-xs font-bold"><CheckCircle2 size={15} className="text-mint-500" />{feature}</div>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-100 px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <Logo />
          <p className="text-xs font-semibold text-slate-400">© 2026 AssessAI. Built for better learning decisions.</p>
        </div>
      </footer>
    </div>
  );
}

function HeroDashboard() {
  return (
    <motion.div initial={{ opacity: 0, x: 35, rotate: 1 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: 0.8, delay: 0.16, ease }} className="relative">
      <div className="absolute -left-10 top-16 h-40 w-40 rounded-full bg-violet-300/30 blur-3xl" />
      <div className="glass relative rounded-[30px] p-3 sm:p-5">
        <div className="rounded-[23px] border border-white bg-white/90 p-4 shadow-sm sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-500">Learner command center</p>
              <h3 className="mt-2 text-lg font-black text-slate-900">Good morning, Priya</h3>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-xs font-black text-violet-600">PS</div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[["86%", "Accuracy"], ["+18", "Rank gain"], ["12", "Day streak"]].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-3">
                <div className="text-lg font-black text-slate-900">{value}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-slate-950 p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-300">AI readiness score</div>
                <div className="mt-1 text-2xl font-black">82<span className="text-sm text-slate-500"> / 100</span></div>
              </div>
              <BrainCircuit className="text-sky-300" size={29} />
            </div>
            <div className="mt-4 h-2 rounded-full bg-white/10"><div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-sky-400 to-violet-400" /></div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500"><Target size={18} /></div>
              <div><div className="text-xs font-extrabold text-slate-800">Coordinate geometry</div><div className="mt-1 text-[10px] font-bold text-slate-400">Priority revision · 20 min</div></div>
            </div>
            <ArrowRight size={16} className="text-slate-400" />
          </div>
        </div>
      </div>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className="absolute -bottom-8 -left-3 rounded-2xl border border-white bg-white p-3 shadow-xl sm:-left-10">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500"><LineChart size={17} /></div>
          <div><div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">This week</div><div className="text-sm font-black text-slate-800">+14.2% progress</div></div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Sidebar({ view, onChange, open, onClose }: { view: AppView; onChange: (view: AppView) => void; open: boolean; onClose: () => void }) {
  const nav = [
    { id: "dashboard" as const, label: "Overview", icon: LayoutDashboard },
    { id: "tests" as const, label: "Test library", icon: FileText },
    { id: "analytics" as const, label: "AI analytics", icon: BrainCircuit },
    { id: "leaderboard" as const, label: "Leaderboard", icon: Trophy },
  ];
  const secondary = [
    { id: "admin" as const, label: "Institute console", icon: UsersRound },
  ];
  return (
    <>
      {open && <button className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" aria-label="Close navigation" onClick={onClose} />}
      <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-slate-200/80 bg-white px-3 py-5 transition-transform lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center justify-between px-2">
          <Logo compact />
          <button className="rounded-lg p-1 text-slate-400 lg:hidden" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="mt-8 px-2 text-[10px] font-black uppercase tracking-[0.19em] text-slate-400">My learning</div>
        <nav className="mt-3 space-y-1">
          {nav.map((item) => (
            <NavButton key={item.id} item={item} active={view === item.id} onClick={() => { onChange(item.id); onClose(); }} />
          ))}
        </nav>
        <div className="mt-7 px-2 text-[10px] font-black uppercase tracking-[0.19em] text-slate-400">Workspace</div>
        <nav className="mt-3 space-y-1">
          {secondary.map((item) => (
            <NavButton key={item.id} item={item} active={view === item.id} onClick={() => { onChange(item.id); onClose(); }} />
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-slate-950 p-4 text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-sky-300"><Sparkles size={16} /></div>
          <h4 className="mt-4 text-xs font-extrabold">Unlock deeper insights</h4>
          <p className="mt-1.5 text-[11px] font-medium leading-5 text-slate-400">Get full adaptive practice and AI study plans.</p>
          <button className="mt-3 flex w-full items-center justify-between text-[11px] font-extrabold text-sky-300">Explore Scholar <ArrowRight size={14} /></button>
        </div>
        <button className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-left">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-[10px] font-black text-violet-600">PS</div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-extrabold text-slate-800">Priya Sharma</div>
            <div className="truncate text-[10px] font-bold text-slate-400">JEE 2027 aspirant</div>
          </div>
          <MoreHorizontal size={16} className="text-slate-400" />
        </button>
      </aside>
    </>
  );
}

function NavButton({ item, active, onClick }: { item: { label: string; icon: typeof Home }; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition", active ? "bg-brand-50 text-brand-600" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800")}>
      <item.icon size={17} strokeWidth={active ? 2.6 : 2.1} />{item.label}
    </button>
  );
}

function Topbar({ onMenu, onLanding }: { onMenu: () => void; onLanding: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 lg:hidden"><Menu size={18} /></button>
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="w-72 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs font-semibold outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:bg-white" placeholder="Search tests, topics, reports" />
        </div>
        <div className="md:hidden"><span className="text-sm font-black tracking-tight text-slate-800">Learning space</span></div>
      </div>
      <div className="flex items-center gap-2">
        <button className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 sm:flex"><Flame size={16} className="fill-orange-500 text-orange-500" />12 day streak</button>
        <button className="relative rounded-full p-2.5 text-slate-500 transition hover:bg-slate-100"><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-brand-500" /></button>
        <button onClick={onLanding} className="hidden rounded-full p-2.5 text-slate-500 transition hover:bg-slate-100 sm:block" title="Back to website"><Grid3X3 size={18} /></button>
      </div>
    </header>
  );
}

function StudentDashboard({ onStart, onNavigate }: { onStart: (test?: (typeof tests)[number]) => void; onNavigate: (view: AppView) => void }) {
  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-500">Monday, 01 June</p>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Good morning, Priya.</h1>
          <p className="mt-1 text-sm font-semibold text-slate-500">Your JEE momentum is building. Keep the streak alive.</p>
        </div>
        <button onClick={() => onStart()} className="flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-xs font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800"><Play size={15} className="fill-white" />Start quick practice</button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={FileText} value="28" label="Tests completed" delta="+4 this month" tone="sky" />
        <MetricCard icon={Target} value="86.4%" label="Average accuracy" delta="+8.2% vs last month" tone="emerald" />
        <MetricCard icon={Clock3} value="1.3m" label="Avg. question time" delta="12s faster this week" tone="violet" />
        <MetricCard icon={Trophy} value="#2,584" label="Predicted JEE rank" delta="↑ 412 positions" tone="orange" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.55fr_.85fr]">
        <Panel>
          <PanelHeading title="Performance trajectory" subtitle="Your test scores compared with peer average" action="Last 6 months" />
          <div className="mt-5 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="scoreFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#159be8" stopOpacity={0.22} /><stop offset="100%" stopColor="#159be8" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid stroke="#edf0f5" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#98a2b3", fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#98a2b3", fontWeight: 700 }} domain={[40, 100]} />
                <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid #eef2f6", boxShadow: "0 10px 30px rgba(16,24,40,.08)", fontSize: 12, fontWeight: 700 }} />
                <Area type="monotone" dataKey="score" stroke="#159be8" fill="url(#scoreFill)" strokeWidth={3} />
                <Line type="monotone" dataKey="peer" stroke="#c1c9d6" strokeDasharray="5 5" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel>
          <PanelHeading title="Subject mastery" subtitle="Accuracy across your core subjects" action="Details" />
          <div className="mt-6 space-y-6">
            {subjectData.map((item) => (
              <div key={item.subject}>
                <div className="mb-2 flex items-center justify-between text-xs font-extrabold"><span className="text-slate-700">{item.subject}</span><span className="text-slate-900">{item.score}%</span></div>
                <div className="h-2.5 rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: `${item.score}%` }} transition={{ duration: 0.8, ease }} className="h-full rounded-full" style={{ backgroundColor: item.fill }} /></div>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate("analytics")} className="mt-7 flex items-center gap-1.5 text-xs font-extrabold text-brand-600">View complete analysis <ArrowRight size={14} /></button>
        </Panel>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
        <UpcomingTests onStart={onStart} />
        <AiCoachCard onNavigate={() => onNavigate("analytics")} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <WeakTopics />
        <DailyTarget />
        <AchievementCard />
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, value, label, delta, tone }: { icon: typeof FileText; value: string; label: string; delta: string; tone: "sky" | "emerald" | "violet" | "orange" }) {
  const tones = { sky: "bg-sky-50 text-sky-600", emerald: "bg-emerald-50 text-emerald-600", violet: "bg-violet-50 text-violet-600", orange: "bg-orange-50 text-orange-600" };
  return (
    <Panel className="flex items-center gap-4 p-5">
      <div className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", tones[tone])}><Icon size={20} /></div>
      <div>
        <div className="text-xl font-black tracking-tight text-slate-900">{value}</div>
        <div className="mt-0.5 text-xs font-extrabold text-slate-600">{label}</div>
        <div className="mt-1 text-[10px] font-bold text-emerald-600">{delta}</div>
      </div>
    </Panel>
  );
}

function UpcomingTests({ onStart }: { onStart: (test: (typeof tests)[number]) => void }) {
  return (
    <Panel>
      <PanelHeading title="Upcoming tests" subtitle="Stay ahead of your schedule" action="View all" />
      <div className="mt-5 space-y-3">
        {tests.slice(0, 3).map((test) => (
          <div key={test.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-100 p-3 transition hover:border-sky-100 hover:bg-sky-50/30">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white", test.accent)}><FileText size={18} /></div>
            <div className="min-w-[180px] flex-1"><div className="text-xs font-extrabold text-slate-800">{test.title}</div><div className="mt-1 text-[10px] font-bold text-slate-400">{test.date} · {test.duration} min · {test.questions} questions</div></div>
            <button onClick={() => onStart(test)} className="rounded-full bg-slate-950 px-3.5 py-2 text-[10px] font-black text-white transition hover:bg-brand-600">Start test</button>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function AiCoachCard({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-[22px] bg-slate-950 p-5 text-white shadow-soft">
      <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="relative">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.17em] text-sky-300"><BrainCircuit size={17} />AI coach brief</div><span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-black uppercase text-sky-200">Updated now</span></div>
        <h3 className="mt-6 max-w-md text-lg font-black tracking-tight">Your speed improved. Coordinate geometry is the next unlock.</h3>
        <p className="mt-3 text-xs font-semibold leading-6 text-slate-400">A focused 20-minute revision set could add 8–12 marks to your next full mock.</p>
        <button onClick={onNavigate} className="mt-6 flex items-center gap-2 text-xs font-extrabold text-sky-300">Open your AI study plan <ArrowRight size={14} /></button>
      </div>
    </div>
  );
}

function WeakTopics() {
  return (
    <Panel>
      <PanelHeading title="Focus areas" subtitle="High-impact topics to revisit" />
      <div className="mt-5 space-y-4">
        {[["Coordinate geometry", "48%", "bg-rose-400"], ["Organic chemistry", "56%", "bg-orange-400"], ["Rotational motion", "63%", "bg-amber-400"]].map(([topic, score, color]) => (
          <div key={topic}>
            <div className="mb-2 flex justify-between text-xs font-bold text-slate-600"><span>{topic}</span><span>{score}</span></div>
            <div className="h-1.5 rounded-full bg-slate-100"><div className={cn("h-full rounded-full", color)} style={{ width: score }} /></div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function DailyTarget() {
  return (
    <Panel>
      <PanelHeading title="Daily target" subtitle="You are nearly there" />
      <div className="mt-5 flex items-center gap-5">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full" style={{ background: "conic-gradient(#159be8 0 78%, #eef2f6 78% 100%)" }}>
          <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white text-xl font-black text-slate-900">78%</div>
        </div>
        <div>
          <div className="text-sm font-black text-slate-800">47 / 60 questions</div>
          <div className="mt-1 text-xs font-semibold text-slate-400">13 more to complete</div>
          <button className="mt-4 text-xs font-extrabold text-brand-600">Continue practice</button>
        </div>
      </div>
    </Panel>
  );
}

function AchievementCard() {
  return (
    <Panel className="relative overflow-hidden">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-yellow-100 blur-2xl" />
      <PanelHeading title="Latest achievement" subtitle="Unlocked yesterday" />
      <div className="relative mt-5 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-lg shadow-orange-200"><Trophy size={28} /></div>
        <div><div className="text-sm font-black text-slate-800">Momentum maker</div><div className="mt-1 text-xs font-semibold leading-5 text-slate-400">Improved test accuracy<br />3 weeks in a row</div></div>
      </div>
    </Panel>
  );
}

function TestLibrary({ onStart }: { onStart: (test: (typeof tests)[number]) => void }) {
  return (
    <div className="mx-auto max-w-[1500px]">
      <PageTitle kicker="Practice arena" title="Test library" text="Choose a full mock, target a chapter, or let AssessAI adapt the next challenge." />
      <div className="mt-7 flex flex-wrap gap-2">
        {["All tests", "JEE Main", "Chapter tests", "Adaptive", "Saved"].map((label, index) => <button key={label} className={cn("rounded-full px-4 py-2 text-xs font-extrabold transition", index === 0 ? "bg-slate-950 text-white" : "border border-slate-200 bg-white text-slate-500 hover:border-sky-200 hover:text-brand-600")}>{label}</button>)}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tests.map((test) => (
          <Panel key={test.id} className="group overflow-hidden p-0">
            <div className={cn("h-2 bg-gradient-to-r", test.accent)} />
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500">{test.category}</span>
                <button className="text-slate-300 transition hover:text-brand-500"><Star size={18} /></button>
              </div>
              <h3 className="mt-5 text-base font-black text-slate-900">{test.title}</h3>
              <p className="mt-2 text-xs font-semibold text-slate-400">{test.date}</p>
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3">
                <TestMeta value={`${test.questions}`} label="Questions" />
                <TestMeta value={`${test.duration}m`} label="Duration" />
                <TestMeta value={`${test.marks}`} label="Marks" />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div><div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{test.level}</div><div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-slate-500"><UsersRound size={13} />{test.attendees} attempts</div></div>
                <button onClick={() => onStart(test)} className="flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white transition group-hover:bg-brand-600">Start <ArrowRight size={14} /></button>
              </div>
            </div>
          </Panel>
        ))}
        <div className="rounded-[22px] border border-dashed border-sky-300 bg-sky-50/50 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-500 shadow-sm"><Sparkles size={20} /></div>
          <h3 className="mt-7 text-base font-black text-slate-900">Let AI choose your next test</h3>
          <p className="mt-2 text-xs font-semibold leading-5 text-slate-500">A 25-question adaptive sprint based on the gaps that matter most right now.</p>
          <button onClick={() => onStart(tests[2])} className="mt-6 flex items-center gap-2 text-xs font-extrabold text-brand-600">Build adaptive test <ArrowRight size={14} /></button>
        </div>
      </div>
    </div>
  );
}

function TestMeta({ value, label }: { value: string; label: string }) {
  return <div><div className="text-sm font-black text-slate-800">{value}</div><div className="mt-0.5 text-[9px] font-black uppercase tracking-wider text-slate-400">{label}</div></div>;
}

function AnalyticsPage() {
  return (
    <div className="mx-auto max-w-[1500px]">
      <PageTitle kicker="Intelligence layer" title="AI performance analytics" text="Your learning behavior, distilled into clear decisions for the week ahead." />
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
        <Panel>
          <PanelHeading title="Accuracy trend" subtitle="Topic-adjusted test accuracy over the last 8 weeks" action="Weekly" />
          <div className="mt-5 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <ReLineChart data={[{ name: "W1", value: 64 }, { name: "W2", value: 69 }, { name: "W3", value: 66 }, { name: "W4", value: 72 }, { name: "W5", value: 75 }, { name: "W6", value: 79 }, { name: "W7", value: 81 }, { name: "W8", value: 86 }]}>
                <CartesianGrid stroke="#edf0f5" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#98a2b3", fontWeight: 700 }} />
                <YAxis domain={[40, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#98a2b3", fontWeight: 700 }} />
                <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid #eef2f6", fontSize: 12, fontWeight: 700 }} />
                <Line dataKey="value" stroke="#159be8" strokeWidth={3} dot={{ fill: "#159be8", r: 4, strokeWidth: 3, stroke: "#fff" }} />
              </ReLineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel>
          <PanelHeading title="Readiness forecast" subtitle="Estimated from your last 12 attempts" />
          <div className="mt-8 flex items-center gap-6">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full" style={{ background: "conic-gradient(#15b887 0 82%, #eef2f6 82% 100%)" }}>
              <div className="flex h-[102px] w-[102px] flex-col items-center justify-center rounded-full bg-white"><span className="text-3xl font-black text-slate-900">82</span><span className="text-[9px] font-black uppercase tracking-wider text-slate-400">Strong</span></div>
            </div>
            <div className="space-y-3">
              {[["Confidence", "High", "text-emerald-600"], ["Score range", "208–224", "text-slate-800"], ["Predicted rank", "2.3K–3.1K", "text-brand-600"]].map(([label, value, color]) => <div key={label}><div className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</div><div className={cn("mt-1 text-sm font-black", color)}>{value}</div></div>)}
            </div>
          </div>
        </Panel>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
        <Panel>
          <PanelHeading title="Topic proficiency map" subtitle="Accuracy versus average answer time" />
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[["Kinematics", "88%", "bg-emerald-50 text-emerald-700"], ["Electrostatics", "79%", "bg-emerald-50 text-emerald-700"], ["Organic chemistry", "56%", "bg-orange-50 text-orange-700"], ["Calculus", "74%", "bg-sky-50 text-sky-700"], ["Coordinate geometry", "48%", "bg-rose-50 text-rose-700"], ["Thermodynamics", "68%", "bg-amber-50 text-amber-700"]].map(([topic, score, color]) => <div key={topic} className={cn("rounded-2xl p-3.5", color)}><div className="text-lg font-black">{score}</div><div className="mt-1 text-[10px] font-black uppercase tracking-wider">{topic}</div></div>)}
          </div>
        </Panel>
        <AiInsightPanel />
      </div>
    </div>
  );
}

function AiInsightPanel({ dark = false }: { dark?: boolean }) {
  const insights = [
    { icon: Target, title: "Fix coordinate geometry first", text: "Your accuracy falls to 48% under time pressure. Revise circles and straight lines before your next mock.", tag: "High impact", color: "text-rose-500 bg-rose-50" },
    { icon: Clock3, title: "Physics speed is trending up", text: "You answered medium questions 14 seconds faster this week without losing accuracy.", tag: "Momentum", color: "text-emerald-500 bg-emerald-50" },
    { icon: BrainCircuit, title: "Your next best action", text: "Take a 20-minute mixed drill: coordinate geometry, organic chemistry, and thermodynamics.", tag: "AI plan", color: "text-violet-500 bg-violet-50" },
  ];
  return (
    <Panel className={cn(dark && "border-white/10 bg-transparent p-0 shadow-none")}>
      <PanelHeading title="AI coach recommendations" subtitle="Prioritized from your latest performance signals" dark={dark} />
      <div className="mt-5 space-y-3">
        {insights.map((insight) => (
          <div key={insight.title} className={cn("rounded-2xl border p-4", dark ? "border-white/10 bg-white/5" : "border-slate-100 bg-slate-50/50")}>
            <div className="flex items-start gap-3">
              <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", insight.color)}><insight.icon size={17} /></div>
              <div>
                <div className="flex flex-wrap items-center gap-2"><h4 className={cn("text-xs font-extrabold", dark ? "text-white" : "text-slate-800")}>{insight.title}</h4><span className="rounded-full bg-brand-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-brand-600">{insight.tag}</span></div>
                <p className={cn("mt-2 text-xs font-semibold leading-5", dark ? "text-slate-400" : "text-slate-500")}>{insight.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function LeaderboardPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageTitle kicker="Live competition" title="Leaderboard" text="Track your consistency, climb with every test, and measure progress against serious learners." />
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {leaderboard.slice(0, 3).map((person, index) => (
          <Panel key={person.name} className={cn("relative text-center", index === 0 && "border-amber-200 bg-gradient-to-b from-amber-50 to-white")}>
            <div className={cn("absolute right-4 top-4", index === 0 ? "text-amber-500" : index === 1 ? "text-slate-400" : "text-orange-500")}><Trophy size={18} /></div>
            <div className={cn("mx-auto flex h-14 w-14 items-center justify-center rounded-full text-sm font-black", avatarColors[index])}>{person.avatar}</div>
            <h3 className="mt-4 text-sm font-black text-slate-800">{person.name}</h3>
            <div className="mt-1 text-xs font-bold text-slate-400">{person.accuracy} accuracy</div>
            <div className="mt-4 text-xl font-black text-slate-900">{person.points}<span className="ml-1 text-[10px] uppercase text-slate-400">pts</span></div>
          </Panel>
        ))}
      </div>
      <Panel className="mt-4 overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4"><div><h3 className="text-sm font-black text-slate-800">JEE weekly league</h3><p className="mt-1 text-xs font-semibold text-slate-400">Updated 4 minutes ago</p></div><button className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600">This week <ChevronDown size={14} /></button></div>
        <div className="thin-scrollbar overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400"><tr><th className="px-5 py-3">Rank</th><th className="px-5 py-3">Learner</th><th className="px-5 py-3">Points</th><th className="px-5 py-3">Accuracy</th><th className="px-5 py-3">Movement</th></tr></thead>
            <tbody>
              {leaderboard.map((person) => (
                <tr key={person.name} className={cn("border-t border-slate-100 text-xs", person.highlight && "bg-sky-50/70")}>
                  <td className="px-5 py-4 font-black text-slate-700">#{person.rank}</td>
                  <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[10px] font-black text-slate-600">{person.avatar}</div><span className="font-extrabold text-slate-800">{person.name}</span>{person.highlight && <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[9px] font-black uppercase text-brand-600">You</span>}</div></td>
                  <td className="px-5 py-4 font-black text-slate-800">{person.points}</td>
                  <td className="px-5 py-4 font-bold text-slate-500">{person.accuracy}</td>
                  <td className={cn("px-5 py-4 font-black", person.trend.startsWith("+") ? "text-emerald-600" : "text-rose-500")}>{person.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

function AdminPage() {
  const revenue = [{ name: "Jan", value: 28 }, { name: "Feb", value: 34 }, { name: "Mar", value: 31 }, { name: "Apr", value: 44 }, { name: "May", value: 53 }, { name: "Jun", value: 61 }];
  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageTitle kicker="Institute console" title="Operations overview" text="Monitor learners, cohorts, assessments, and subscription health in one place." />
        <button className="flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-xs font-extrabold text-white"><Plus size={15} />Create live test</button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={UsersRound} value="12,482" label="Active learners" delta="+18.4% this month" tone="sky" />
        <MetricCard icon={FileText} value="328" label="Published tests" delta="+24 this month" tone="violet" />
        <MetricCard icon={Activity} value="4,281" label="Live participants" delta="Across 8 test rooms" tone="emerald" />
        <MetricCard icon={Zap} value="₹6.14L" label="Monthly revenue" delta="+12.8% vs May" tone="orange" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
        <Panel>
          <PanelHeading title="Subscription revenue" subtitle="Monthly recurring revenue across plans" action="Last 6 months" />
          <div className="mt-5 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue}><CartesianGrid stroke="#edf0f5" vertical={false} /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#98a2b3", fontWeight: 700 }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#98a2b3", fontWeight: 700 }} /><Tooltip contentStyle={{ borderRadius: 14, border: "1px solid #eef2f6", fontSize: 12, fontWeight: 700 }} /><Bar dataKey="value" fill="#159be8" radius={[8, 8, 0, 0]} /></BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel>
          <PanelHeading title="Quick actions" subtitle="Common admin workflows" />
          <div className="mt-4 grid grid-cols-2 gap-2">
            {[["Generate questions", WandSparkles], ["Import question bank", UploadCloud], ["Manage batches", UsersRound], ["Send announcement", Bell]].map(([label, Icon]) => {
              const ActionIcon = Icon as typeof WandSparkles;
              return <button key={label as string} className="rounded-2xl border border-slate-100 p-3 text-left transition hover:border-sky-200 hover:bg-sky-50"><ActionIcon size={18} className="text-brand-600" /><div className="mt-4 text-[11px] font-extrabold leading-4 text-slate-700">{label as string}</div></button>;
            })}
          </div>
        </Panel>
      </div>
      <Panel className="mt-4 overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"><div><h3 className="text-sm font-black text-slate-800">Live assessment rooms</h3><p className="mt-1 text-xs font-semibold text-slate-400">Participation and integrity monitoring in real time</p></div><button className="text-xs font-extrabold text-brand-600">View all rooms</button></div>
        <div className="thin-scrollbar overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400"><tr><th className="px-5 py-3">Assessment</th><th className="px-5 py-3">Cohort</th><th className="px-5 py-3">Participants</th><th className="px-5 py-3">Integrity flags</th><th className="px-5 py-3">Status</th></tr></thead>
            <tbody>
              {[["JEE Main Mock 12", "JEE 2027 · Batch A", "1,842 / 2,100", "18", "Live"], ["NEET Biology Grand Test", "NEET 2027 · All batches", "1,206 / 1,450", "7", "Live"], ["MHT-CET Mathematics", "Weekend CET cohort", "928 / 1,100", "4", "Starts in 18m"]].map(([test, cohort, people, flags, status]) => <tr key={test} className="border-t border-slate-100 text-xs"><td className="px-5 py-4 font-extrabold text-slate-800">{test}</td><td className="px-5 py-4 font-semibold text-slate-500">{cohort}</td><td className="px-5 py-4 font-bold text-slate-700">{people}</td><td className="px-5 py-4 font-black text-orange-600">{flags}</td><td className="px-5 py-4"><span className={cn("rounded-full px-2.5 py-1 text-[10px] font-black", status === "Live" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500")}>{status}</span></td></tr>)}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

function TestEngine({ title, onExit, onSubmit }: { title: string; onExit: () => void; onSubmit: (result: { correct: number; wrong: number; skipped: number; score: number }) => void }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [statuses, setStatuses] = useState<Record<number, QuestionStatus>>({ 1: "notAnswered" });
  const [seconds, setSeconds] = useState(52 * 60 + 34);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const question = examQuestions[current];

  function finish() {
    const correct = examQuestions.filter((item) => answers[item.id] === item.answer).length;
    const attempted = Object.keys(answers).length;
    const wrong = attempted - correct;
    onSubmit({ correct, wrong, skipped: examQuestions.length - attempted, score: correct * 4 - wrong });
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          finish();
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  });

  useEffect(() => {
    setStatuses((previous) => {
      if (previous[question.id]) return previous;
      return { ...previous, [question.id]: "notAnswered" };
    });
  }, [question.id]);

  function choose(option: string) {
    setAnswers((previous) => ({ ...previous, [question.id]: option }));
    setStatuses((previous) => ({ ...previous, [question.id]: "answered" }));
  }

  function goTo(index: number) {
    setCurrent(index);
    setPaletteOpen(false);
  }

  function review() {
    setStatuses((previous) => ({ ...previous, [question.id]: "review" }));
    if (current < examQuestions.length - 1) goTo(current + 1);
  }

  const time = `${Math.floor(seconds / 3600).toString().padStart(2, "0")}:${Math.floor((seconds % 3600) / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
  const counts = {
    answered: Object.values(statuses).filter((value) => value === "answered").length,
    review: Object.values(statuses).filter((value) => value === "review").length,
    notAnswered: Object.values(statuses).filter((value) => value === "notAnswered").length,
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">
      <header className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3"><Logo compact /><div className="hidden h-6 w-px bg-slate-200 sm:block" /><div><div className="text-xs font-black text-slate-800">{title}</div><div className="mt-0.5 text-[10px] font-bold text-slate-400">JEE Main · Full syllabus mock</div></div></div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-rose-50 px-3 py-2 text-xs font-black text-rose-600"><Clock3 size={15} />{time}</div>
          <button onClick={() => setSubmitOpen(true)} className="rounded-full bg-brand-500 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-brand-600">Submit test</button>
        </div>
      </header>
      <div className="flex min-h-[calc(100vh-68px)]">
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
            <div className="flex gap-2">{["Physics", "Chemistry", "Mathematics"].map((subject) => <button key={subject} className={cn("rounded-full px-3 py-1.5 text-[11px] font-extrabold", question.subject === subject ? "bg-brand-50 text-brand-600" : "text-slate-400")}>{subject}</button>)}</div>
            <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400"><span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-500" />Session protected</span><span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-brand-500" />Auto-saved</span></div>
          </div>
          <div className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3"><span className="text-sm font-black text-slate-900">Question {current + 1}</span><span className="rounded-full bg-orange-50 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-orange-600">{question.difficulty}</span></div>
                <span className="text-[11px] font-bold text-slate-400">+4 for correct · −1 for incorrect</span>
              </div>
              <Panel className="mt-5 p-5 sm:p-7">
                <p className="text-sm font-bold leading-7 text-slate-800 sm:text-base">{question.prompt}</p>
                <div className="mt-7 space-y-3">
                  {question.options.map((option) => {
                    const selected = answers[question.id] === option.id;
                    return <button key={option.id} onClick={() => choose(option.id)} className={cn("flex w-full items-center gap-4 rounded-2xl border p-4 text-left text-sm font-semibold transition", selected ? "border-brand-400 bg-brand-50 text-brand-600 shadow-sm" : "border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50/30")}><span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-black", selected ? "border-brand-500 bg-brand-500 text-white" : "border-slate-200 bg-slate-50 text-slate-500")}>{option.id}</span>{option.label}</button>;
                  })}
                </div>
              </Panel>
            </div>
          </div>
          <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 sm:px-6">
            <button onClick={review} className="rounded-full border border-violet-200 bg-violet-50 px-4 py-2.5 text-xs font-extrabold text-violet-600">Mark for review</button>
            <div className="flex gap-2">
              <button disabled={current === 0} onClick={() => goTo(current - 1)} className="flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-extrabold text-slate-600 disabled:opacity-40"><ChevronLeft size={14} />Previous</button>
              <button onClick={() => current === examQuestions.length - 1 ? setSubmitOpen(true) : goTo(current + 1)} className="flex items-center gap-1 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white">{current === examQuestions.length - 1 ? "Finish" : "Save & next"}<ChevronRight size={14} /></button>
            </div>
          </div>
        </main>
        <aside className={cn("fixed inset-y-0 right-0 z-40 w-[296px] border-l border-slate-200 bg-white p-4 transition-transform lg:static lg:translate-x-0", paletteOpen ? "translate-x-0" : "translate-x-full")}>
          <button className="mb-4 text-slate-400 lg:hidden" onClick={() => setPaletteOpen(false)}><X size={18} /></button>
          <div className="rounded-2xl bg-slate-950 p-4 text-white"><div className="text-[10px] font-black uppercase tracking-[0.16em] text-sky-300">Test progress</div><div className="mt-3 text-2xl font-black">{Object.keys(answers).length}<span className="text-sm text-slate-500"> / {examQuestions.length}</span></div><div className="mt-3 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-brand-400" style={{ width: `${(Object.keys(answers).length / examQuestions.length) * 100}%` }} /></div></div>
          <div className="mt-5 text-xs font-black text-slate-800">Question palette</div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {examQuestions.map((item, index) => {
              const state = statuses[item.id] || "notVisited";
              return <button key={item.id} onClick={() => goTo(index)} className={cn("h-10 rounded-xl text-xs font-black transition", current === index && "ring-2 ring-brand-400 ring-offset-2", state === "answered" && "bg-emerald-500 text-white", state === "review" && "bg-violet-500 text-white", state === "notAnswered" && "bg-orange-100 text-orange-600", state === "notVisited" && "bg-slate-100 text-slate-500")}>{item.id}</button>;
            })}
          </div>
          <div className="mt-6 space-y-2 text-[10px] font-bold text-slate-500"><Legend color="bg-emerald-500" label={`Answered (${counts.answered})`} /><Legend color="bg-violet-500" label={`Marked for review (${counts.review})`} /><Legend color="bg-orange-200" label={`Not answered (${counts.notAnswered})`} /><Legend color="bg-slate-200" label="Not visited" /></div>
          <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-3"><div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-slate-500"><ShieldCheck size={14} className="text-emerald-500" />Integrity monitor active</div><p className="mt-2 text-[10px] font-semibold leading-4 text-slate-400">Tab changes and fullscreen activity are logged during live assessments.</p></div>
        </aside>
      </div>
      <button onClick={() => setPaletteOpen(true)} className="fixed bottom-20 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg lg:hidden"><Grid3X3 size={19} /></button>
      {submitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-500"><CircleHelp size={21} /></div>
            <h3 className="mt-5 text-xl font-black text-slate-900">Submit your attempt?</h3>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">You answered {Object.keys(answers).length} of {examQuestions.length} questions. You can still review the remaining questions before submitting.</p>
            <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center"><TestMeta value={`${counts.answered}`} label="Answered" /><TestMeta value={`${counts.review}`} label="Review" /><TestMeta value={`${examQuestions.length - Object.keys(answers).length}`} label="Skipped" /></div>
            <div className="mt-6 flex gap-2"><button onClick={() => setSubmitOpen(false)} className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-xs font-extrabold text-slate-600">Continue test</button><button onClick={finish} className="flex-1 rounded-full bg-brand-500 px-4 py-3 text-xs font-extrabold text-white">Submit now</button></div>
            <button onClick={onExit} className="mt-4 w-full text-center text-[11px] font-bold text-slate-400">Exit without submitting</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return <div className="flex items-center gap-2"><span className={cn("h-2.5 w-2.5 rounded", color)} />{label}</div>;
}

function ResultPage({ result, onNavigate }: { result: { correct: number; wrong: number; skipped: number; score: number }; onNavigate: (view: AppView) => void }) {
  const total = result.correct + result.wrong + result.skipped;
  const accuracy = result.correct + result.wrong === 0 ? 0 : Math.round((result.correct / (result.correct + result.wrong)) * 100);
  const pie = [{ name: "Correct", value: result.correct, color: "#15b887" }, { name: "Incorrect", value: result.wrong, color: "#ff8b68" }, { name: "Skipped", value: result.skipped, color: "#dce3ec" }];
  return (
    <div className="mx-auto max-w-6xl">
      <div className="rounded-[28px] bg-slate-950 p-6 text-white shadow-soft sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.17em] text-sky-300"><Sparkles size={15} />Attempt evaluated instantly</div><h1 className="mt-4 text-3xl font-black tracking-tight">Good work, Priya.</h1><p className="mt-2 max-w-xl text-sm font-semibold leading-6 text-slate-400">Your result is ready. AssessAI has already prioritized the topics most likely to lift your next score.</p></div>
          <button onClick={() => onNavigate("analytics")} className="flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-xs font-extrabold text-white">Open AI analysis <ArrowRight size={14} /></button>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={Trophy} value={`${result.score} / ${total * 4}`} label="Total score" delta="Evaluated with negative marking" tone="sky" />
        <MetricCard icon={Target} value={`${accuracy}%`} label="Attempt accuracy" delta={`${result.correct} questions correct`} tone="emerald" />
        <MetricCard icon={UsersRound} value="#2,584" label="Predicted rank" delta="Top 12% of your cohort" tone="violet" />
        <MetricCard icon={Clock3} value="1m 18s" label="Average time" delta="14s faster than last test" tone="orange" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
        <Panel>
          <PanelHeading title="Attempt breakdown" subtitle="Your answer distribution" />
          <div className="mt-3 h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={pie} dataKey="value" nameKey="name" innerRadius={58} outerRadius={82} paddingAngle={4}>{pie.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">{pie.map((item) => <div key={item.name}><div className="text-lg font-black" style={{ color: item.color }}>{item.value}</div><div className="text-[9px] font-black uppercase tracking-wider text-slate-400">{item.name}</div></div>)}</div>
        </Panel>
        <Panel>
          <PanelHeading title="Subject performance" subtitle="Score contribution and topic confidence" />
          <div className="mt-5 space-y-5">
            {[["Physics", "82%", "+8 marks", "#15b887"], ["Chemistry", "74%", "+3 marks", "#7b5cf0"], ["Mathematics", "68%", "Needs work", "#159be8"]].map(([subject, value, note, color]) => <div key={subject}><div className="mb-2 flex justify-between text-xs font-extrabold text-slate-700"><span>{subject}</span><span>{value} · <span className="text-slate-400">{note}</span></span></div><div className="h-2.5 rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: value, backgroundColor: color }} /></div></div>)}
          </div>
          <div className="mt-6 rounded-2xl bg-orange-50 p-4"><div className="flex gap-3"><BrainCircuit size={19} className="shrink-0 text-orange-500" /><div><div className="text-xs font-black text-orange-800">Highest-impact correction</div><p className="mt-1 text-xs font-semibold leading-5 text-orange-700">Revise circle equations and spend 20 minutes on a timed coordinate geometry drill.</p></div></div></div>
        </Panel>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={() => onNavigate("tests")} className="rounded-full bg-slate-950 px-5 py-3 text-xs font-extrabold text-white">Practice recommended topics</button>
        <button onClick={() => onNavigate("dashboard")} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-extrabold text-slate-600">Back to overview</button>
      </div>
    </div>
  );
}

function PageTitle({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return <div><p className="text-xs font-black uppercase tracking-[0.18em] text-brand-500">{kicker}</p><h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{title}</h1><p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-slate-500">{text}</p></div>;
}

function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(16,24,40,0.035)]", className)}>{children}</div>;
}

function PanelHeading({ title, subtitle, action, dark }: { title: string; subtitle: string; action?: string; dark?: boolean }) {
  return <div className="flex items-start justify-between gap-3"><div><h3 className={cn("text-sm font-black", dark ? "text-white" : "text-slate-800")}>{title}</h3><p className={cn("mt-1 text-xs font-semibold", dark ? "text-slate-400" : "text-slate-400")}>{subtitle}</p></div>{action && <button className={cn("shrink-0 text-[11px] font-extrabold", dark ? "text-sky-300" : "text-brand-600")}>{action}</button>}</div>;
}

function SectionHeading({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return <div className="mx-auto max-w-2xl text-center"><div className="text-xs font-black uppercase tracking-[0.2em] text-brand-500">{kicker}</div><h2 className="mt-4 text-3xl font-black tracking-[-0.045em] text-slate-900 sm:text-4xl">{title}</h2><p className="mt-4 text-sm font-semibold leading-6 text-slate-500 sm:text-base">{text}</p></div>;
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-md shadow-sky-100"><GraduationCap size={20} /></div>{!compact && <div className="text-lg font-black tracking-[-0.04em] text-slate-900">Assess<span className="text-brand-500">AI</span></div>}</div>;
}
