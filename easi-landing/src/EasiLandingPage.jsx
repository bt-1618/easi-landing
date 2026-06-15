import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";

const DEMO_URL = "https://calendly.com/bhavik-easitrials/30min";
const cn = (...c) => c.filter(Boolean).join(" ");
const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } };
const mono = { fontFamily: "'Geist Mono','SF Mono',ui-monospace,monospace" };

function Logo({ dark = false, h = 40 }) {
  return <img src="/easi-logo.png" alt="Easi" style={{ height: h, width: "auto", filter: dark ? "brightness(0) invert(1)" : "none" }} />;
}
function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div style={{ scaleX: x, transformOrigin: "0%" }} className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[60]" />;
}
function Tilt({ children }) {
  const ref = useRef(null);
  const move = (e) => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5; const py = (e.clientY - r.top) / r.height - 0.5; el.style.transform = `perspective(1100px) rotateY(${px * 4}deg) rotateX(${-py * 4}deg)`; };
  const leave = () => { if (ref.current) ref.current.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg)"; };
  return <div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ transition: "transform .3s cubic-bezier(.22,1,.36,1)" }}>{children}</div>;
}

function Navbar() {
  const [s, setS] = useState(false);
  useEffect(() => { const f = () => setS(window.scrollY > 12); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <motion.nav initial={{ y: -36, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className={cn("fixed inset-x-0 top-0 z-50 transition-all", s ? "bg-white/85 backdrop-blur-xl border-b border-line py-2.5" : "py-4")}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Logo h={56} />
        <div className="hidden md:flex items-center gap-8 text-[14px] font-medium text-sub">
          <a href="#product" className="hover:text-ink transition">Product</a>
          <a href="#amendment" className="hover:text-ink transition">Amendments</a>
          <a href="#compliance" className="hover:text-ink transition">Compliance</a>
          <a href={DEMO_URL} className="px-4 py-2 rounded-lg bg-accent text-white font-semibold hover:bg-blue-700 transition">Book a demo</a>
        </div>
      </div>
    </motion.nav>
  );
}

function HeroViewer() {
  const [s, setS] = useState(0);
  useEffect(() => { const i = setInterval(() => setS((p) => (p + 1) % 3), 3200); return () => clearInterval(i); }, []);
  const rows = [["Screening", "Day -28 to -1"], ["Visit 1", "Day 1"], ["Visit 2", "Day 15 ±3"], ["Visit 4", "Day 29 ±2"]];
  return (
    <div className="rounded-2xl border border-line bg-white overflow-hidden" style={{ boxShadow: "0 30px 60px -28px rgba(2,12,40,.28)" }}>
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-line bg-[#FAFAFA]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" /><span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" /><span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" />
        <span className="ml-2 text-[12px] text-sub" style={mono}>AZD1222_Protocol_v3.pdf · 241 pp</span>
        <span className="ml-auto text-[11px] text-ok font-semibold flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-ok animate-pulse" />live</span>
      </div>
      <div className="p-5 min-h-[376px]">
        <motion.div key={s} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          {s === 0 && (<div>
            <div className="text-[11px] uppercase tracking-wider text-sub" style={mono}>Section 6 · Visit schedule</div>
            <div className="mt-3 rounded-xl border border-line overflow-hidden text-[12px]">
              <div className="grid grid-cols-[1.4fr_1fr_repeat(3,0.6fr)] bg-[#F8FAFC] text-sub font-medium" style={mono}>{["Visit", "Timepoint", "CBC", "ECG", "Vitals"].map((h) => <div key={h} className="px-2.5 py-2 border-b border-line">{h}</div>)}</div>
              {rows.map((r, i) => (<div key={i} className="grid grid-cols-[1.4fr_1fr_repeat(3,0.6fr)] border-b border-line last:border-0">
                <div className="px-2.5 py-2 text-ink">{r[0]}</div>
                <div className={cn("px-2.5 py-2", r[0] === "Visit 4" ? "bg-blue-50 text-blue-700 font-semibold rounded" : "text-sub")} style={mono}>{r[1]}</div>
                <div className="px-2.5 py-2 text-ok">✓</div><div className="px-2.5 py-2 text-ok">✓</div><div className="px-2.5 py-2 text-ok">{i > 0 ? "✓" : "—"}</div>
              </div>))}
            </div>
            <div className="mt-3 text-[12px] text-sub leading-relaxed">Subjects return at <mark className="bg-blue-100 text-blue-800 rounded px-1">Day 29 ±2</mark> for <mark className="bg-blue-100 text-blue-800 rounded px-1">CBC</mark> and <mark className="bg-blue-100 text-blue-800 rounded px-1">ECG</mark>, with continuous AE monitoring.</div>
          </div>)}
          {s === 1 && (<div className="flex flex-col justify-center h-[340px]">
            <div className="text-[13px] font-semibold text-ink flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> AI extracting…</div>
            <div className="mt-4 space-y-2.5">{[["29", "visits"], ["23", "eligibility criteria"], ["14", "AE rules"], ["8", "amendment dependencies"]].map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.18 }} className="flex items-center gap-2.5 text-[13px]"><span className="text-ok">✓</span><span className="font-semibold text-ink" style={mono}>{r[0]}</span><span className="text-sub">{r[1]}</span></motion.div>))}</div>
          </div>)}
          {s === 2 && (<div>
            <div className="flex items-center justify-between"><div className="text-[11px] uppercase tracking-wider text-sub" style={mono}>Today</div><div className="text-[11px] text-sub">Coordinator · Sarah</div></div>
            <div className="mt-3 rounded-xl border-l-4 border-l-red-500 border border-line bg-red-50/60 p-3"><div className="flex items-center justify-between"><span className="text-[13px] font-semibold text-red-700">CARDIO-301 · pt014</span><span className="text-[10px] bg-red-600 text-white rounded px-2 py-0.5">window closes tomorrow</span></div><div className="mt-1.5 flex gap-3 text-[12px]"><span className="text-red-700">CBC pending</span><span className="text-red-700">ECG pending</span></div></div>
            <div className="mt-2.5 rounded-xl border-l-4 border-l-amber-400 border border-line bg-amber-50/60 p-3"><div className="flex items-center justify-between"><span className="text-[13px] font-semibold text-amber-800">ONCO-205 · pt027</span><span className="text-[10px] bg-amber-500 text-white rounded px-2 py-0.5">AE follow-up</span></div></div>
            <div className="mt-2.5 rounded-xl border border-line bg-[#FAFAFA] p-3 text-[12px] text-sub">NEUR-118 · pt009 · re-consent required</div>
          </div>)}
        </motion.div>
      </div>
    </div>
  );
}

function Hero() {
  const checks = ["visit schedules", "patient timelines", "coordinator workflows", "visit windows", "amendment updates", "pre-deviation alerts"];
  return (
    <header className="relative bg-white pt-32 pb-20 overflow-hidden">
      <div className="pointer-events-none absolute -top-10 right-0 w-[680px] h-[520px] rounded-full opacity-60 blur-3xl" style={{ background: "radial-gradient(closest-side, #E6EEFF, transparent)" }} />
      <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
        <motion.div {...reveal}>
          <h1 className="text-[44px] lg:text-[58px] font-extrabold tracking-tightest leading-[1.02] text-ink">Operationalize clinical trials in minutes.</h1>
          <p className="mt-6 text-[18px] text-sub leading-relaxed" style={{ maxWidth: "60ch" }}>Upload a protocol PDF. Easi automatically generates everything your site needs to run the study, before a patient is ever enrolled.</p>
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5" style={{ maxWidth: 460 }}>{checks.map((c) => <div key={c} className="flex items-center gap-2 text-[14px] text-ink"><span className="text-ok">✓</span>{c}</div>)}</div>
          <div className="mt-8 flex items-center gap-5"><a href={DEMO_URL} className="px-6 py-3.5 rounded-xl bg-accent text-white font-semibold hover:bg-blue-700 transition">Book a demo</a><a href="#product" className="text-[14px] font-medium text-sub hover:text-ink transition">See how it works ↓</a></div>
          <div className="mt-8 text-[13px] text-sub">Built by a former CRC · 21 CFR Part 11 audit trail · Works alongside CTMS &amp; eSource</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative"><Tilt><HeroViewer /></Tilt></motion.div>
      </div>
    </header>
  );
}

function SecHead({ eyebrow, title, dark }) {
  return (<motion.div {...reveal} className="max-w-2xl mb-12"><div className={cn("text-[12px] font-bold uppercase tracking-wider", dark ? "text-[#60A5FA]" : "text-accent")}>{eyebrow}</div><h2 className={cn("mt-3 text-[32px] lg:text-[40px] font-extrabold tracking-tightest leading-tight", dark ? "text-white" : "text-ink")}>{title}</h2></motion.div>);
}

function Extraction() {
  return (
    <section id="product" className="py-24 border-t border-line" style={{ background: "#FAFBFC" }}>
      <div className="max-w-6xl mx-auto px-6">
        <SecHead eyebrow="Protocol extraction" title="It reads the protocol the way a coordinator does" />
        <motion.div {...reveal} className="grid lg:grid-cols-[1fr_auto_1fr] gap-6 items-center">
          <div className="rounded-2xl border border-line p-5 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 hover:border-slate-300" style={{ boxShadow: "0 20px 40px -28px rgba(2,12,40,.2)" }}>
            <div className="text-[11px] text-sub" style={mono}>AZD1222_Protocol_v3.pdf · p.84</div>
            <div className="mt-3 text-[13px] leading-[1.9] text-ink"><div className="font-semibold">6.2 Treatment period</div>Subjects return at <mark className="bg-blue-100 text-blue-800 rounded px-1">Day 29 ±2 days</mark>. At this visit, <mark className="bg-blue-100 text-blue-800 rounded px-1">CBC required</mark> and <mark className="bg-blue-100 text-blue-800 rounded px-1">ECG required</mark> must be performed prior to dosing. Vital signs collected at every visit.</div>
          </div>
          <div className="hidden lg:flex flex-col items-center text-accent"><span className="text-2xl">→</span></div>
          <div className="rounded-2xl border border-line p-5 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 hover:border-slate-300">
            <div className="text-[13px] font-bold text-ink">Visit 4</div>
            <div className="mt-3 space-y-2 text-[13px]">
              <div className="flex justify-between"><span className="text-sub">Window</span><span className="text-ink font-medium" style={mono}>Day 27 – 31</span></div>
              <div className="flex justify-between"><span className="text-sub">Procedures</span><span className="text-ink">CBC ✓ · ECG ✓ · Vitals ✓</span></div>
              <div className="flex justify-between"><span className="text-sub">Eligibility</span><span className="text-ok">✓ imported</span></div>
              <div className="flex justify-between"><span className="text-sub">AE rules</span><span className="text-ok">✓ imported</span></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function VisitWindow() {
  return (
    <section className="bg-white py-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <SecHead eyebrow="Visit-window intelligence" title="Every window, tracked to the day" />
        <motion.div {...reveal} className="rounded-2xl border border-line overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5" style={{ boxShadow: "0 20px 40px -28px rgba(2,12,40,.2)" }}>
          <div className="px-5 py-3 border-b border-line flex items-center justify-between"><span className="text-[13px] font-semibold text-ink">pt014 · Week 4</span><span className="text-[12px] text-sub" style={mono}>Jun 22 → Jun 25</span></div>
          <div className="p-5 space-y-2.5 text-[13px]">
            <div className="flex items-center justify-between"><span className="text-ink">CBC</span><span className="text-ok">✓ completed</span></div>
            <div className="flex items-center justify-between"><span className="text-ink">ECG</span><span className="text-amber-600 font-medium">⚠ due tomorrow</span></div>
            <div className="flex items-center justify-between"><span className="text-ink">Vitals</span><span className="text-ok">✓ completed</span></div>
            <div className="mt-3 pt-3 border-t border-line flex items-center justify-between"><span className="text-sub">Deviation risk</span><span className="text-[12px] font-bold text-red-600 bg-red-50 rounded px-2 py-1">HIGH</span></div>
            <div className="flex items-center gap-2 text-[11px] text-sub" style={mono}>alerts sent · <span className="text-ink">7d</span> <span className="text-ink">3d</span> <span className="text-red-600 font-semibold">1d</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Amendment() {
  const [phase, setPhase] = useState(0);
  const ref = useRef(null); const inView = useInView(ref, { once: false, margin: "-120px" });
  useEffect(() => {
    if (!inView) { setPhase(0); return; }
    const run = () => { setPhase(0); setTimeout(() => setPhase(1), 1400); setTimeout(() => setPhase(2), 3800); };
    run(); const loop = setInterval(run, 7200); return () => clearInterval(loop);
  }, [inView]);
  const pts = ["pt014", "pt021", "pt034", "pt041"];
  return (
    <section id="amendment" className="py-28" style={{ background: "radial-gradient(900px 360px at 50% -5%, #16203A, transparent), #0B1020" }}>
      <div className="max-w-6xl mx-auto px-6">
        <SecHead eyebrow="Amendment propagation" title="An amendment, applied to every patient in seconds" dark />
        <motion.div {...reveal} ref={ref} className="rounded-2xl overflow-hidden bg-white" style={{ boxShadow: "0 40px 90px -30px rgba(37,99,235,.35), 0 0 0 1px rgba(255,255,255,.06)" }}>
          <div className="px-5 py-3 border-b border-line flex items-center justify-between bg-[#FAFAFA]"><span className="text-[13px] font-semibold text-ink" style={mono}>Protocol Amendment #3</span><span className="text-[11px] text-sub">diff · v3 → v4</span></div>
          <div className="grid md:grid-cols-2">
            <div className="p-6 border-b md:border-b-0 md:border-r border-line">
              <div className="text-[11px] uppercase tracking-wider text-sub mb-3" style={mono}>Changes</div>
              <div className="text-[12.5px] space-y-1.5" style={mono}>
                <div className="text-sub">Visit 4 window</div>
                <div className="rounded-md bg-red-50 text-red-700 px-3 py-1.5 flex items-center gap-2"><span className="text-red-400">−</span> Day 29 ±3</div>
                <div className="rounded-md bg-green-50 text-green-700 px-3 py-1.5 flex items-center gap-2"><span className="text-green-500">+</span> Day 29 ±2</div>
                <div className="text-sub mt-3">ECG requirement</div>
                <div className="rounded-md bg-red-50 text-red-700 px-3 py-1.5 flex items-center gap-2"><span className="text-red-400">−</span> optional</div>
                <div className="rounded-md bg-green-50 text-green-700 px-3 py-1.5 flex items-center gap-2"><span className="text-green-500">+</span> required</div>
              </div>
            </div>
            <div className="p-6">
              <div className="text-[11px] uppercase tracking-wider text-sub mb-3" style={mono}>Impact</div>
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[["12", "patients"], ["3", "future visits"], ["1", "PI approval"]].map((x) => (<div key={x[1]} className="rounded-lg bg-[#F8FAFC] border border-line px-3 py-2.5"><div className="text-[24px] font-extrabold tracking-tightest text-ink leading-none">{x[0]}</div><div className="text-[11px] text-sub mt-1">{x[1]}</div></div>))}
              </div>
              {phase === 0 && (<motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full rounded-lg bg-accent text-white text-[13px] font-semibold py-2.5 hover:bg-blue-700 transition">Apply to all patients →</motion.button>)}
              {phase >= 1 && (<div className="rounded-lg border border-line overflow-hidden">
                <div className="bg-[#FAFAFA] px-3 py-1.5 text-[11px] text-sub" style={mono}>updating schedules…</div>
                <div className="p-3 space-y-1.5" style={mono}>
                  {pts.map((p, i) => (<motion.div key={p} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.22 }} className="flex items-center justify-between text-[12px]"><span className="text-ink">{p}</span><span className="text-ok">updated ✓</span></motion.div>))}
                  <div className="text-[11px] text-sub">…+8 more</div>
                </div>
              </div>)}
              {phase >= 2 && (<motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px]"><span className="text-ink font-semibold">12 schedules updated</span><span className="text-accent font-semibold">PI sign-off requested</span><span className="text-ok font-semibold">✓ complete</span></motion.div>)}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Workboard() {
  const rows = [
    ["CARDIO-301", "pt014", "Visit window closes tomorrow", "CBC · ECG pending", "Sarah", "red", "Act now"],
    ["ONCO-205", "pt027", "AE follow-up required", "Grade 2 · day 4", "Marcus", "amber", "Today"],
    ["NEUR-118", "pt009", "Re-consent required", "ICF v4 · amendment", "Sarah", "blue", "This week"],
    ["CARDIO-301", "pt041", "Labs due in 3 days", "CBC · chem panel", "Priya", "amber", "This week"],
  ];
  const C = { red: ["#FEF2F2", "#B91C1C", "#DC2626"], amber: ["#FFFBEB", "#92400E", "#F59E0B"], blue: ["#EFF4FF", "#1E40AF", "#2563EB"] };
  return (
    <section className="py-24 border-t border-line" style={{ background: "#FAFBFC" }}>
      <div className="max-w-6xl mx-auto px-6">
        <SecHead eyebrow="Cross-trial workboard" title="Every coordinator's brain, in one screen" />
        <motion.div {...reveal} className="rounded-2xl border border-line bg-white overflow-hidden" style={{ boxShadow: "0 24px 50px -30px rgba(2,12,40,.22)" }}>
          <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-[#FAFAFA]"><span className="text-[12px] font-semibold text-ink">Today · 4 patients need attention</span><span className="text-[11px] text-sub" style={mono}>3 trials</span></div>
          <div className="divide-y divide-line">
            {rows.map((r, i) => { const col = C[r[5]]; return (
              <div key={i} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50" style={{ borderLeft: `4px solid ${col[2]}` }}>
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: col[2] }} />
                <div className="w-28 shrink-0"><div className="text-[12px] font-bold" style={{ ...mono, color: col[1] }}>{r[0]}</div><div className="text-[11px] text-sub" style={mono}>{r[1]}</div></div>
                <div className="flex-1 min-w-0"><div className="text-[13.5px] font-medium text-ink truncate">{r[2]}</div><div className="text-[12px] text-sub truncate">{r[3]}</div></div>
                <div className="hidden sm:flex items-center gap-2 shrink-0"><span className="w-6 h-6 rounded-full bg-blue-100 text-accent text-[10px] font-bold flex items-center justify-center">{r[4][0]}</span><span className="text-[12px] text-sub w-12">{r[4]}</span></div>
                <span className="text-[10px] font-semibold rounded-md px-2.5 py-1 shrink-0" style={{ background: col[0], color: col[1] }}>{r[6]}</span>
              </div>
            ); })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const before = ["Read the 240-page protocol", "Build schedules in spreadsheets", "Calculate every window by hand", "Track amendments manually", "Discover the deviation afterward"];
  const after = ["Upload the protocol PDF", "AI extracts the workflow", "Windows generated automatically", "Alerts fire before a deviation", "Amendments propagate instantly"];
  const Col = ({ tag, time, items, accent }) => (
    <div className={cn("rounded-2xl p-7 border h-full", accent ? "border-accent/25 bg-blue-50/40" : "border-line bg-white")}>
      <div className="flex items-center justify-between">
        <div className={cn("text-[12px] font-bold uppercase tracking-wider", accent ? "text-accent" : "text-sub")}>{tag}</div>
        <div className={cn("text-[12px] font-semibold rounded-full px-2.5 py-1", accent ? "bg-accent text-white" : "bg-slate-100 text-sub")}>{time}</div>
      </div>
      <div className="mt-6">
        {items.map((it, i) => (<div key={i}>
          <div className="flex items-center gap-3 text-[14px]">
            <span className={cn("w-6 h-6 rounded-full flex items-center justify-center text-[12px] shrink-0", accent ? "bg-accent text-white" : "bg-slate-100 text-sub")}>{accent ? "✓" : (i + 1)}</span>
            <span className={accent ? "text-ink font-medium" : "text-sub"}>{it}</span>
          </div>
          {i < items.length - 1 && <div className={cn("ml-[11px] my-1 h-4 w-px", accent ? "bg-accent/30" : "bg-line")} />}
        </div>))}
      </div>
    </div>
  );
  return (
    <section className="bg-white py-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <SecHead eyebrow="How it changes the work" title="Days of coordinator work, gone" />
        <div className="grid md:grid-cols-2 gap-5"><motion.div {...reveal}><Col tag="Today, by hand" time="~3 days" items={before} /></motion.div><motion.div {...reveal}><Col tag="With Easi" time="~10 min" items={after} accent /></motion.div></div>
      </div>
    </section>
  );
}

function Compliance() {
  const logs = [["09:24:11", "visit_completed", "pt014 · CBC, ECG"], ["09:25:02", "deviation_drafted", "pt014 · automatic"], ["09:31:48", "amendment_applied", "#3 · 12 patients"], ["09:32:10", "pi_signed", "Dr. Okafor"], ["09:40:55", "consent_captured", "pt041 · ICF v4"]];
  return (
    <section id="compliance" className="bg-white py-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SecHead eyebrow="Built for compliance" title="A tamper-evident record of everything" />
          <p className="text-[16px] text-sub leading-relaxed -mt-6" style={{ maxWidth: "58ch" }}>Every protocol-driven action is appended to a 21 CFR Part 11 audit trail with actor, timestamp, and reason. Validate before you go live; export an inspection-ready record in minutes.</p>
          <div className="mt-6 flex flex-wrap gap-2">{["21 CFR Part 11", "HIPAA / BAA", "Append-only", "PI e-signature", "Site-owned data"].map((b) => <span key={b} className="text-[13px] font-medium text-ink border border-line px-3 py-1.5 rounded-lg">{b}</span>)}</div>
        </div>
        <motion.div {...reveal} className="rounded-xl overflow-hidden border border-[#1E293B]" style={{ background: "#0B1020" }}>
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#1E293B]"><span className="w-2.5 h-2.5 rounded-full bg-[#334155]" /><span className="w-2.5 h-2.5 rounded-full bg-[#334155]" /><span className="w-2.5 h-2.5 rounded-full bg-[#334155]" /><span className="ml-2 text-[11px] text-slate-500" style={mono}>trial_audit.log</span></div>
          <div className="p-4 space-y-1.5 text-[12px]" style={mono}>{logs.map((l, i) => (<motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="flex gap-3"><span className="text-slate-500">{l[0]}</span><span className="text-[#60A5FA]">{l[1]}</span><span className="text-slate-300 ml-auto">{l[2]}</span></motion.div>))}</div>
        </motion.div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="py-24 border-t border-line" style={{ background: "#FAFBFC" }}>
      <div className="max-w-3xl mx-auto px-6">
        <motion.div {...reveal} className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-accent text-white font-bold flex items-center justify-center shrink-0 mt-1">BT</div>
          <div className="flex-1">
            <div className="relative rounded-2xl rounded-tl-sm bg-white border border-line p-6" style={{ boxShadow: "0 18px 40px -30px rgba(2,12,40,.25)" }}>
              <div className="absolute -left-1.5 top-4 w-3 h-3 bg-white border-l border-b border-line rotate-45" />
              <div className="text-[12px] font-semibold text-accent mb-2">Why we built Easi</div>
              <p className="text-[20px] font-bold tracking-tight text-ink leading-snug">"I was a CRC managing dozens of patients across trials with nothing but spreadsheets and memory. Easi is the system I wish I'd had."</p>
            </div>
            <div className="mt-3 ml-1 text-[13px]"><span className="font-semibold text-ink">Bhavik Tadigotla</span><span className="text-sub"> · Founder, former CRC</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24" style={{ background: "#0B1020" }}>
      <div className="max-w-3xl mx-auto px-6 text-center"><motion.div {...reveal}>
        <h2 className="text-[34px] lg:text-[44px] font-extrabold tracking-tightest text-white">See Easi run on your own protocol</h2>
        <p className="mt-4 text-[17px] text-slate-300">Bring a protocol. We'll extract it live in 15 minutes.</p>
        <a href={DEMO_URL} className="inline-block mt-8 px-7 py-3.5 rounded-xl bg-white text-[#0B1020] font-semibold hover:bg-slate-100 transition">Book a demo</a>
      </motion.div></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="text-slate-400 py-12" style={{ background: "#070A14" }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo dark h={44} />
        <div className="flex gap-6 text-[14px]"><a href="#product" className="hover:text-white transition">Product</a><a href="#amendment" className="hover:text-white transition">Amendments</a><a href="#compliance" className="hover:text-white transition">Compliance</a><a href={DEMO_URL} className="hover:text-white transition">Book a demo</a></div>
        <div className="text-[12px]">© {new Date().getFullYear()} Easi</div>
      </div>
    </footer>
  );
}

export default function EasiLandingPage() {
  return (<div className="font-sans antialiased text-ink"><ScrollBar /><Navbar /><Hero /><Extraction /><VisitWindow /><Amendment /><Workboard /><BeforeAfter /><Compliance /><Founder /><CTA /><Footer /></div>);
}
