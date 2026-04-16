import { useState, useEffect, useRef } from "react";

// ─── Utility ────────────────────────────────────────────────────────────────
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// ─── Navbar ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M8 3v10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="8" cy="8" r="2.5" fill="white"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Easi</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Product", "How it works", "For Sites", "Pricing"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a href="#" className="hidden md:block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Sign in
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            Book a demo
          </a>
        </div>
      </div>
    </nav>
  );
}

// ─── Dashboard Mockup ────────────────────────────────────────────────────────
function DashboardMockup() {
  return (
    <div className="relative w-full max-w-xl ml-auto">
      {/* Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-indigo-500/10 rounded-3xl blur-2xl" />

      {/* Main window */}
      <div className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <div className="w-3 h-3 rounded-full bg-emerald-400" />
          <span className="ml-3 text-xs font-medium text-slate-400">easi.app — Protocol Dashboard</span>
        </div>

        {/* Sidebar + Content */}
        <div className="flex h-80">
          {/* Sidebar */}
          <div className="w-44 border-r border-slate-100 bg-slate-50 p-3 flex flex-col gap-1">
            {[
              { icon: "▦", label: "Overview", active: true },
              { icon: "⊞", label: "Screening", active: false },
              { icon: "◷", label: "Visit Schedule", active: false },
              { icon: "⚠", label: "AE Tracker", active: false },
              { icon: "📋", label: "Deviations", active: false },
              { icon: "✓", label: "Audit Log", active: false },
            ].map(({ icon, label, active }) => (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-2 px-2 py-1.5 rounded-md text-xs font-medium cursor-pointer",
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-500 hover:bg-slate-100"
                )}
              >
                <span className="text-xs">{icon}</span>
                {label}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 p-4 space-y-3 overflow-hidden">
            {/* Header row */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-800">BEACON-301 Protocol</div>
                <div className="text-xs text-slate-400">Phase III · 24 active participants</div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-600 font-medium">Audit-ready</span>
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Upcoming Visits", value: "7", color: "text-blue-600", bg: "bg-blue-50" },
                { label: "Open AEs", value: "2", color: "text-amber-600", bg: "bg-amber-50" },
                { label: "Deviations", value: "0", color: "text-emerald-600", bg: "bg-emerald-50" },
              ].map(({ label, value, color, bg }) => (
                <div key={label} className={cn("rounded-lg p-2.5", bg)}>
                  <div className={cn("text-lg font-bold", color)}>{value}</div>
                  <div className="text-xs text-slate-500 leading-tight">{label}</div>
                </div>
              ))}
            </div>

            {/* Visit checklist */}
            <div className="bg-slate-50 rounded-lg p-3 space-y-2">
              <div className="text-xs font-semibold text-slate-700 mb-1">Today's Checklist · Visit 3 (Day 29)</div>
              {[
                { task: "Confirm eligibility re-check", done: true },
                { task: "CBC & metabolic panel drawn", done: true },
                { task: "ECOG status documented", done: false },
                { task: "Concomitant meds reviewed", done: false },
              ].map(({ task, done }) => (
                <div key={task} className="flex items-center gap-2">
                  <div
                    className={cn(
                      "w-3.5 h-3.5 rounded flex items-center justify-center flex-shrink-0 border",
                      done ? "bg-blue-600 border-blue-600" : "border-slate-300"
                    )}
                  >
                    {done && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span className={cn("text-xs", done ? "text-slate-400 line-through" : "text-slate-700")}>
                    {task}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating AE badge */}
      <div className="absolute -right-4 top-16 bg-white border border-amber-200 shadow-lg rounded-xl px-3 py-2 flex items-center gap-2 animate-bounce" style={{ animationDuration: "3s" }}>
        <div className="w-2 h-2 rounded-full bg-amber-400" />
        <span className="text-xs font-semibold text-slate-700">AE auto-detected</span>
      </div>

      {/* Floating protocol badge */}
      <div className="absolute -left-6 bottom-12 bg-white border border-blue-100 shadow-lg rounded-xl px-3 py-2 flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center flex-shrink-0">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
            <rect x="1" y="1" width="8" height="10" rx="1" stroke="white" strokeWidth="1.2"/>
            <path d="M3 4h4M3 6h4M3 8h2" stroke="white" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-800">Protocol imported</div>
          <div className="text-xs text-slate-400">47 steps extracted</div>
        </div>
      </div>
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left copy */}
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            AI-powered clinical trial operations
          </div>

          {/* Headline */}
          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
            Your protocol PDF,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              turned into a workflow
            </span>{" "}
            your team can actually run.
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-slate-500 leading-relaxed max-w-lg">
            Easi extracts inclusion/exclusion criteria, visit schedules, labs, and adverse event requirements — then turns them into structured checklists, reminders, and an audit-ready system your site can trust.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Book a demo
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-slate-700 font-semibold px-6 py-3.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
              </svg>
              See how it works
            </a>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            {[
              "SOC 2 compliant",
              "HIPAA-ready",
              "IRB workflow support",
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-sm text-slate-500">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="#10b981" strokeWidth="1.5"/>
                  <path d="M4.5 7l2 2 3-3" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dashboard mockup */}
        <DashboardMockup />
      </div>
    </section>
  );
}

// ─── Logos ───────────────────────────────────────────────────────────────────
function LogoBar() {
  const logos = ["Memorial Sloan Kettering", "UCSF Clinical Trials", "Duke Clinical Research", "Mayo Clinic Sites", "Johns Hopkins CTU"];
  return (
    <section className="py-12 border-y border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">
          Trusted by research sites across the country
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 opacity-40">
          {logos.map((name) => (
            <span key={name} className="text-slate-600 font-semibold text-sm tracking-tight">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Problem Section ─────────────────────────────────────────────────────────
function ProblemSection() {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
        <div className="inline-block bg-slate-800 text-slate-300 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-widest">
          The problem
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
          Protocols are 200-page documents.<br />
          <span className="text-slate-400">Your team runs them from memory and spreadsheets.</span>
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Coordinators spend hours manually decoding protocols, building trackers from scratch, and hoping nothing falls through the cracks before the next monitoring visit.
        </p>

        <div className="grid md:grid-cols-3 gap-6 pt-8 text-left">
          {[
            {
              icon: "📄",
              title: "Hours lost to protocol review",
              desc: "Coordinators manually re-read protocols before every visit to find the right labs, exclusion criteria, or timing windows.",
            },
            {
              icon: "⚠️",
              title: "Missed steps = deviations",
              desc: "One overlooked eligibility criterion or delayed lab draw becomes a protocol deviation — and a sponsor finding.",
            },
            {
              icon: "📊",
              title: "Spreadsheets don't scale",
              desc: "Tracking AEs, deviations, and consent timelines across 10+ participants in Excel is a compliance risk waiting to happen.",
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-slate-800 border border-slate-700 rounded-2xl p-6 space-y-3">
              <div className="text-2xl">{icon}</div>
              <div className="font-semibold text-white">{title}</div>
              <div className="text-sm text-slate-400 leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Upload your protocol PDF",
      desc: "Drop in your IRB-approved protocol. Easi parses the full document — eligibility criteria, visit windows, required assessments, lab panels, and timelines.",
      tag: "< 2 minutes",
    },
    {
      num: "02",
      title: "Easi builds your operational workflow",
      desc: "Every visit gets a structured checklist. Inclusion/exclusion criteria become a screening workflow. AE and deviation categories are pre-configured to match your protocol.",
      tag: "Automated",
    },
    {
      num: "03",
      title: "Run your trial with confidence",
      desc: "Coordinators follow step-by-step visit checklists, log events in real time, get reminders for upcoming windows, and maintain a complete audit trail automatically.",
      tag: "Audit-ready",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-widest">
            How it works
          </div>
          <h2 className="text-4xl font-bold text-slate-900">From protocol to execution in minutes</h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            No setup fees. No custom implementation. Upload your protocol and your team is operational the same day.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-200 to-transparent" />

          <div className="space-y-12">
            {steps.map(({ num, title, desc, tag }, i) => (
              <div
                key={num}
                className={cn(
                  "flex flex-col lg:flex-row items-center gap-8",
                  i % 2 !== 0 && "lg:flex-row-reverse"
                )}
              >
                {/* Text */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">{num}</span>
                    <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">{tag}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
                  <p className="text-slate-500 leading-relaxed">{desc}</p>
                </div>

                {/* Visual */}
                <div className="flex-1 bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-200 rounded-2xl p-8 flex items-center justify-center min-h-48">
                  {i === 0 && <UploadVisual />}
                  {i === 1 && <WorkflowVisual />}
                  {i === 2 && <AuditVisual />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function UploadVisual() {
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 w-full text-center bg-white/60">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 15V3m0 0L8 7m4-4 4 4" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="text-sm font-semibold text-slate-700">Drop protocol PDF here</div>
        <div className="text-xs text-slate-400 mt-1">BEACON-301_Protocol_v2.3.pdf</div>
      </div>
      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2 w-full justify-center">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-sm font-medium text-emerald-700">Protocol parsed — 47 steps identified</span>
      </div>
    </div>
  );
}

function WorkflowVisual() {
  return (
    <div className="w-full space-y-2">
      {[
        { label: "Screening workflow", items: 8, color: "bg-blue-500" },
        { label: "Visit checklists (12 visits)", items: 47, color: "bg-indigo-500" },
        { label: "Lab panel schedule", items: 14, color: "bg-violet-500" },
        { label: "AE/deviation categories", items: 22, color: "bg-purple-500" },
      ].map(({ label, items, color }) => (
        <div key={label} className="flex items-center gap-3 bg-white rounded-lg border border-slate-200 px-4 py-2.5">
          <div className={cn("w-2 h-2 rounded-full", color)} />
          <span className="text-sm font-medium text-slate-700 flex-1">{label}</span>
          <span className="text-xs text-slate-400 font-semibold">{items} steps</span>
        </div>
      ))}
    </div>
  );
}

function AuditVisual() {
  return (
    <div className="w-full space-y-2">
      {[
        { action: "Visit 3 checklist completed", user: "S. Chen, CRC", time: "Today 09:14", ok: true },
        { action: "ECOG status documented", user: "S. Chen, CRC", time: "Today 09:16", ok: true },
        { action: "AE reported — Grade 2 fatigue", user: "Dr. Patel, PI", time: "Today 11:02", ok: true },
        { action: "Sponsor notified within window", user: "System", time: "Today 11:05", ok: true },
      ].map(({ action, user, time, ok }) => (
        <div key={action} className="flex items-start gap-3 bg-white rounded-lg border border-slate-200 px-4 py-2.5">
          <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
              <path d="M1 3l2 2 4-4" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-slate-800 truncate">{action}</div>
            <div className="text-xs text-slate-400">{user} · {time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Features ────────────────────────────────────────────────────────────────
function Features() {
  const features = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11h14M11 4v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          <circle cx="11" cy="11" r="3" fill="currentColor" opacity=".3"/>
        </svg>
      ),
      title: "Protocol-driven screening",
      desc: "Inclusion and exclusion criteria are extracted directly from your protocol and turned into a guided screening workflow. No manual transcription.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="3" y="3" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M7 11l2.5 2.5 5.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Visit checklists",
      desc: "Each visit has a structured, protocol-aligned checklist. Coordinators complete steps in order, and nothing gets forgotten before a monitoring visit.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M11 7v4l2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      ),
      title: "Visit window reminders",
      desc: "Easi calculates allowable visit windows from your protocol and alerts the team when participants are approaching or outside their window.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 3l2 5h5l-4 3 1.5 5L11 13l-4.5 3 1.5-5-4-3h5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Adverse event tracking",
      desc: "Log AEs with the correct severity grading, causality, and reporting timelines pulled from your protocol. Get notified when SAE reporting windows are approaching.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M5 5h12M5 9h12M5 13h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          <circle cx="16" cy="16" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M14.8 16.8l.8.8 1.6-1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Deviation management",
      desc: "Document protocol deviations with structured root cause analysis, corrective action plans, and sponsor notification records — all tied to your audit log.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 17l5-5 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="3" y="3" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" opacity=".3"/>
        </svg>
      ),
      title: "Audit-ready logs",
      desc: "Every action in Easi is time-stamped, user-attributed, and exportable. Walk into any monitoring visit or audit with a complete, clean record.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-widest">
            Features
          </div>
          <h2 className="text-4xl font-bold text-slate-900">Built for how clinical trials actually run</h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Every feature maps to a real operational task your coordinators do every day — just without the manual overhead.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                {icon}
              </div>
              <h3 className="font-bold text-slate-900">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats ───────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {[
          { value: "< 5 min", label: "Protocol import time" },
          { value: "~8 hrs", label: "Saved per week per coordinator" },
          { value: "Zero", label: "Spreadsheets required" },
          { value: "100%", label: "Audit trail coverage" },
        ].map(({ value, label }) => (
          <div key={label} className="space-y-2">
            <div className="text-4xl font-bold text-blue-600">{value}</div>
            <div className="text-sm text-slate-500 font-medium">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────────
function Testimonials() {
  const quotes = [
    {
      text: "We used to spend the first hour of every visit prep just reading through the protocol again. With Easi, that time is gone. The checklist is right there.",
      name: "Clinical Research Coordinator",
      site: "Academic Medical Center, Phase II Oncology Trial",
    },
    {
      text: "The AE tracking alone is worth it. We know exactly what needs to be reported, when, and we have the documentation ready before the monitor asks.",
      name: "Site Manager",
      site: "Community Research Site, Phase III Cardiology Study",
    },
    {
      text: "Our last monitoring visit had zero findings. That's never happened. The audit log is just clean — everything is documented exactly how it should be.",
      name: "Principal Investigator",
      site: "University Research Institute",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-widest">
            From the field
          </div>
          <h2 className="text-4xl font-bold text-slate-900">What research teams say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map(({ text, name, site }) => (
            <div key={name} className="bg-white border border-slate-200 rounded-2xl p-7 space-y-5 flex flex-col">
              <div className="text-3xl text-blue-200 font-serif leading-none">"</div>
              <p className="text-slate-700 leading-relaxed flex-1 text-sm">
                {text}
              </p>
              <div>
                <div className="font-semibold text-slate-900 text-sm">{name}</div>
                <div className="text-xs text-slate-400 mt-0.5">{site}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
          Ready to stop running trials from a spreadsheet?
        </h2>
        <p className="text-xl text-blue-200 max-w-xl mx-auto">
          See how Easi turns your next protocol into a workflow your whole site can execute on — starting day one.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
          >
            Book a demo
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-white font-semibold px-8 py-4 rounded-xl border border-white/30 hover:bg-white/10 transition-colors"
          >
            See how it works
          </a>
        </div>
        <p className="text-sm text-blue-300">No commitment required · Works with any protocol PDF</p>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3v8" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                  <circle cx="7" cy="7" r="2" fill="white"/>
                </svg>
              </div>
              <span className="text-white font-bold text-lg">Easi</span>
            </div>
            <p className="text-sm leading-relaxed">
              AI-powered clinical trial operations for sites that can't afford to miss a step.
            </p>
          </div>

          {[
            {
              heading: "Product",
              links: ["Protocol import", "Visit checklists", "AE tracking", "Deviation management", "Audit logs"],
            },
            {
              heading: "For teams",
              links: ["Research coordinators", "Site managers", "Principal investigators", "Sponsor oversight"],
            },
            {
              heading: "Company",
              links: ["About", "Careers", "Privacy policy", "Terms of service", "Contact"],
            },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <div className="text-white font-semibold text-sm mb-4">{heading}</div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">© 2025 Easi Health Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1l1 3h3l-2.5 2 1 3L6 7.5 3.5 9l1-3L2 4h3z" fill="#10b981"/>
              </svg>
              HIPAA-ready
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1l1 3h3l-2.5 2 1 3L6 7.5 3.5 9l1-3L2 4h3z" fill="#10b981"/>
              </svg>
              SOC 2 compliant
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function EasiLandingPage() {
  return (
    <div className="font-sans antialiased text-slate-900">
      <Navbar />
      <Hero />
      <LogoBar />
      <ProblemSection />
      <HowItWorks />
      <Features />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
