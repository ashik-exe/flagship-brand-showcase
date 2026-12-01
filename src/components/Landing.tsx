import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/chess-hands-hero.jpg";

const NAV = ["Product", "Method", "Customers", "Pricing", "Journal"];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight ${className}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="shrink-0">
        <path fill="currentColor" d="M12 2a3 3 0 0 1 1.6 5.54L15 11h-6l1.4-3.46A3 3 0 0 1 12 2Zm-4 11h8l1.5 6H6.5L8 13Zm-3 7h14v2H5v-2Z" />
      </svg>
      Gambit
    </span>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const words1 = ["Make", "the", "move"];
  const words2 = ["that", "builds", "your", "team"];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      el.style.setProperty("--scroll", String(Math.min(window.scrollY / window.innerHeight, 1)));
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => { el.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section
      ref={ref}
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-cobalt text-primary-foreground"
      style={{ ["--mx" as string]: 0, ["--my" as string]: 0, ["--sx" as string]: "50%", ["--sy" as string]: "40%" }}
    >
      {/* artwork layer */}
      <div
        className="absolute inset-[-4%] -z-20 bg-cover bg-bottom"
        style={{
          backgroundImage: `url(${heroImg})`,
          transform: "translate3d(calc(var(--mx) * -36px), calc(var(--my) * -24px + var(--scroll) * 120px), 0) scale(calc(1.04 + var(--scroll) * .08))",
        }}
        role="img"
        aria-label="Two hands holding a chess king and a pawn above a glowing chessboard"
      />
      {/* spotlight */}
      <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(520px circle at var(--sx) var(--sy), color-mix(in oklab, var(--paper) 18%, transparent), transparent 60%)" }} />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-cobalt to-transparent" />

      <header className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 p-1 backdrop-blur-md md:flex">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="rounded-full px-4 py-1.5 text-sm text-primary-foreground/85 transition hover:bg-primary-foreground/15 hover:text-primary-foreground">{n}</a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-2">
          <a href="#pricing" className="hidden rounded-full border border-primary-foreground/50 px-4 py-2 text-sm font-medium transition hover:bg-primary-foreground/10 sm:inline-flex">Start free</a>
          <a href="#demo" className="rounded-full bg-primary-foreground px-4 py-2 text-sm font-semibold text-cobalt transition hover:scale-[1.03]">Book a demo</a>
        </div>
      </header>

      <div
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pb-[22vh] pt-8 text-center"
        style={{ transform: "translate3d(calc(var(--mx) * 14px), calc(var(--my) * 10px - var(--scroll) * 80px), 0)", opacity: "calc(1 - var(--scroll) * 1.2)" }}
      >
        <a href="#method" className="animate-rise group inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 py-1 pl-1 pr-3 text-xs backdrop-blur-md">
          <span className="rounded-full bg-primary-foreground px-2 py-0.5 font-semibold text-cobalt">New</span>
          Opening Book — AI interview kits, built from your best hires
          <span className="transition group-hover:translate-x-0.5">→</span>
        </a>
        <h1 className="mt-7 font-display text-[clamp(2.75rem,6.6vw,6rem)] font-bold leading-[0.92] tracking-[-0.055em]">
          <span className="block">
            {words1.map((w, i) => (
              <span key={w} className="animate-rise mr-[0.22em] inline-block last:mr-0" style={{ animationDelay: `${150 + i * 90}ms` }}>{w}</span>
            ))}
          </span>
          <span className="block">
            {words2.map((w, i) => (
              <span key={w} className={`animate-rise mr-[0.22em] inline-block last:mr-0 ${w === "builds" ? "font-serif font-normal italic tracking-[-0.02em]" : ""}`} style={{ animationDelay: `${420 + i * 90}ms` }}>{w}</span>
            ))}
          </span>
        </h1>
        <p className="animate-rise mt-6 max-w-xl text-base text-primary-foreground/80 md:text-lg" style={{ animationDelay: "850ms" }}>
          Gambit is the hiring platform for teams that think three moves ahead — source, evaluate and close great people in half the time.
        </p>
        <div className="animate-rise mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: "1000ms" }}>
          <a href="#pricing" className="rounded-full border border-primary-foreground/60 px-6 py-3 text-sm font-medium backdrop-blur-sm transition hover:bg-primary-foreground/10">Start free — 14 days</a>
          <a href="#demo" className="rounded-full bg-primary-foreground px-6 py-3 text-sm font-semibold text-cobalt shadow-[0_20px_50px_-15px_var(--cobalt-deep)] transition hover:scale-[1.03]">Book a demo</a>
        </div>
      </div>

      {/* floating depth cards */}
      <div className="pointer-events-none absolute left-[6%] top-[60%] z-10 hidden lg:block" style={{ transform: "translate3d(calc(var(--mx) * 50px), calc(var(--my) * 40px), 0)" }}>
        <div className="animate-floaty rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 p-3 pr-5 text-left backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-full bg-primary-foreground font-semibold text-cobalt">AK</div>
            <div>
              <p className="text-sm font-semibold">Amara K. · Staff Engineer</p>
              <p className="text-xs text-primary-foreground/70">Scorecard 4.8 · Offer accepted</p>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute right-[7%] top-[30%] z-10 hidden lg:block" style={{ transform: "translate3d(calc(var(--mx) * -60px), calc(var(--my) * -40px), 0)" }}>
        <div className="animate-floaty rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 text-left backdrop-blur-xl" style={{ animationDelay: "-3s" }}>
          <p className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/70">Time to hire</p>
          <p className="font-display text-3xl font-bold tracking-tight">−47%</p>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between px-5 pb-6 text-xs text-primary-foreground/70 md:px-8">
        <span>Est. 2026 · Lisbon / New York</span>
        <span className="hidden sm:inline">Scroll to make your opening ↓</span>
        <span>Trusted by 2,400+ teams</span>
      </div>
    </section>
  );
}

const LOGOS = ["Northwind", "Halcyon", "Brightloop", "Kestrel", "Oakmont", "Parallel", "Lumen&Co", "Vanta Labs"];

function Marquee() {
  return (
    <section className="border-b border-border bg-paper py-10">
      <p className="mb-6 text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">Teams who hire with conviction</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-16">
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <span key={i} className="font-display text-2xl font-bold tracking-tight text-foreground/35">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const MOVES = [
  { n: "01", t: "Open", d: "Write role briefs in minutes. Gambit drafts the scorecard from what made your last great hire great.", k: "e4" },
  { n: "02", t: "Develop", d: "Source across 40+ boards and your own network. Every candidate ranked against the scorecard, not keywords.", k: "Nf3" },
  { n: "03", t: "Evaluate", d: "Structured interview kits, live notes and bias checks keep every panel honest and every decision explainable.", k: "Bb5" },
  { n: "04", t: "Checkmate", d: "Offers, approvals and e-signatures in one flow. Candidates sign in 2.3 days on average.", k: "O-O" },
];

function Method() {
  const [active, setActive] = useState(0);
  return (
    <section id="method" className="bg-paper px-5 py-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-7xl">
            Hiring is a game <span className="font-serif font-normal italic text-cobalt">of position.</span>
          </h2>
          <p className="max-w-md text-lg text-muted-foreground md:justify-self-end">Four moves. One shared board. Recruiters, hiring managers and candidates always know whose turn it is.</p>
        </div>
        <div className="mt-16 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div className="reveal grid gap-3">
            {MOVES.map((m, i) => (
              <button
                key={m.n}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-6 rounded-2xl border p-6 text-left transition-all duration-500 ${active === i ? "border-cobalt bg-cobalt text-primary-foreground" : "border-border bg-card hover:border-foreground/30"}`}
              >
                <span className="font-mono text-sm opacity-60">{m.n}</span>
                <span className="min-w-0">
                  <span className="block font-display text-2xl font-bold tracking-tight">{m.t}</span>
                  <span className={`mt-2 block overflow-hidden text-sm transition-all duration-500 ${active === i ? "max-h-24 opacity-90" : "max-h-0 opacity-0"}`}>{m.d}</span>
                </span>
                <span className="font-serif text-2xl italic opacity-70">{m.k}</span>
              </button>
            ))}
          </div>
          <Board active={active} />
        </div>
      </div>
    </section>
  );
}

function Board({ active }: { active: number }) {
  const pos = [[4, 4], [5, 5], [1, 3], [6, 7]];
  const [px, py] = pos[active] ?? [4, 4];
  return (
    <div className="reveal grain relative overflow-hidden rounded-3xl bg-ink p-8 text-primary-foreground">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-primary-foreground/60">
        <span>Pipeline board</span><span>Move {active + 1} / 4</span>
      </div>
      <div className="mx-auto mt-8 grid aspect-square w-full max-w-sm grid-cols-8 overflow-hidden rounded-xl border border-primary-foreground/10 [perspective:900px]">
        {Array.from({ length: 64 }).map((_, i) => {
          const x = i % 8, y = Math.floor(i / 8);
          const dark = (x + y) % 2 === 1;
          const on = x === px && y === py;
          return (
            <div key={i} className={`relative transition-colors duration-500 ${on ? "bg-cobalt" : dark ? "bg-primary-foreground/[0.06]" : "bg-transparent"}`}>
              {on && <span className="absolute inset-0 grid place-items-center text-2xl">♞</span>}
            </div>
          );
        })}
      </div>
      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        {[["148", "Sourced"], ["32", "Interviewed"], ["4", "Offers"]].map(([v, l], i) => (
          <div key={l} className="rounded-xl border border-primary-foreground/10 p-3">
            <p className="font-display text-2xl font-bold" style={{ opacity: i <= active ? 1 : 0.35 }}>{v}</p>
            <p className="text-xs text-primary-foreground/60">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Product() {
  const items = [
    { t: "Scorecards that learn", d: "Gambit studies your top performers and suggests the signals that actually predict success." },
    { t: "One-click panels", d: "Calendars, rooms and interview kits booked for the whole loop in a single move." },
    { t: "Fair by design", d: "Anonymised first reviews and calibrated ratings reduce bias before it reaches the debrief." },
    { t: "Candidate concierge", d: "A branded portal with live status updates. 92% of candidates rate it five stars." },
    { t: "Live analytics", d: "Funnel health, source ROI and time-to-hire on a board your CFO will understand." },
    { t: "Plays well with others", d: "Native sync with Slack, Workday, Greenhouse exports, Google and Microsoft calendars." },
  ];
  return (
    <section id="product" className="bg-ink px-5 py-28 text-primary-foreground md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="reveal text-xs uppercase tracking-[0.25em] text-primary-foreground/50">The product</p>
        <h2 className="reveal mt-4 max-w-3xl font-display text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-7xl">
          Every piece, <span className="font-serif font-normal italic text-cobalt">in its place.</span>
        </h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-primary-foreground/10 bg-primary-foreground/10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <div key={it.t} className="reveal group relative bg-ink p-8 transition-colors duration-500 hover:bg-cobalt" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="font-mono text-xs text-primary-foreground/40 group-hover:text-primary-foreground/80">0{i + 1}</span>
              <h3 className="mt-10 font-display text-2xl font-bold tracking-tight">{it.t}</h3>
              <p className="mt-3 text-sm text-primary-foreground/65 group-hover:text-primary-foreground/90">{it.d}</p>
              <span className="absolute right-8 top-8 text-xl opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const s = [["47%", "faster time-to-hire"], ["3.1×", "more qualified shortlists"], ["92%", "offer acceptance"], ["$18k", "saved per hire"]];
  return (
    <section className="bg-paper px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {s.map(([v, l], i) => (
          <div key={l} className="reveal border-t border-foreground pt-6" style={{ transitionDelay: `${i * 80}ms` }}>
            <p className="font-display text-6xl font-bold tracking-[-0.05em] text-cobalt md:text-7xl">{v}</p>
            <p className="mt-2 text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Customers() {
  return (
    <section id="customers" className="bg-paper px-5 pb-28 md:px-8">
      <div className="reveal grain relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-cobalt px-8 py-20 text-primary-foreground md:px-20">
        <span className="font-serif text-8xl leading-none opacity-40">“</span>
        <blockquote className="-mt-6 max-w-4xl font-display text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl">
          We hired 38 engineers in a quarter without adding a recruiter. Gambit made every hiring manager <span className="font-serif font-normal italic">feel like a grandmaster.</span>
        </blockquote>
        <div className="mt-10 flex items-center gap-4">
          <div className="grid size-12 place-items-center rounded-full bg-primary-foreground font-semibold text-cobalt">RD</div>
          <div>
            <p className="font-semibold">Rhea Desai</p>
            <p className="text-sm text-primary-foreground/70">VP People, Halcyon</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const PLANS = [
  { n: "Pawn", p: "$0", d: "For founders making their first hires.", f: ["2 open roles", "Basic scorecards", "Careers page"] },
  { n: "Knight", p: "$249", d: "For growing teams hiring every month.", f: ["Unlimited roles", "AI interview kits", "Panel scheduling", "Analytics"], hot: true },
  { n: "King", p: "Custom", d: "For organisations hiring at scale.", f: ["SSO & SCIM", "Workday sync", "Dedicated strategist", "99.99% SLA"] },
];

function Pricing() {
  return (
    <section id="pricing" className="bg-paper px-5 pb-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="reveal text-center font-display text-5xl font-bold tracking-[-0.045em] md:text-7xl">
          Choose your <span className="font-serif font-normal italic text-cobalt">opening.</span>
        </h2>
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <div key={p.n} className={`reveal flex flex-col rounded-3xl border p-8 transition hover:-translate-y-1 ${p.hot ? "border-cobalt bg-cobalt text-primary-foreground shadow-[0_30px_80px_-30px_var(--cobalt)]" : "border-border bg-card"}`} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold">{p.n}</h3>
                {p.hot && <span className="rounded-full bg-primary-foreground px-3 py-1 text-xs font-semibold text-cobalt">Most played</span>}
              </div>
              <p className={`mt-2 text-sm ${p.hot ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.d}</p>
              <p className="mt-8 font-display text-5xl font-bold tracking-tight">{p.p}<span className="text-base font-medium opacity-60">{p.p.startsWith("$") && p.p !== "$0" ? " /mo" : ""}</span></p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.f.map((f) => <li key={f} className="flex gap-2"><span>✓</span>{f}</li>)}
              </ul>
              <a href="#demo" className={`mt-10 rounded-full px-5 py-3 text-center text-sm font-semibold transition hover:scale-[1.02] ${p.hot ? "bg-primary-foreground text-cobalt" : "bg-foreground text-background"}`}>
                {p.n === "King" ? "Talk to sales" : "Get started"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="demo" className="grain relative overflow-hidden bg-ink px-5 pt-24 text-primary-foreground md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="reveal grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-7xl">
            Your move.
          </h2>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 rounded-full border border-primary-foreground/20 p-1.5">
            <label htmlFor="email" className="sr-only">Work email</label>
            <input id="email" type="email" required placeholder="you@company.com" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-hidden placeholder:text-primary-foreground/40" />
            <button className="shrink-0 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold">Book a demo</button>
          </form>
        </div>
        <div className="mt-20 grid gap-8 border-t border-primary-foreground/10 py-10 text-sm text-primary-foreground/60 sm:grid-cols-4">
          <Logo className="text-primary-foreground" />
          <div className="space-y-2"><p className="text-primary-foreground">Product</p><p>Sourcing</p><p>Interview kits</p><p>Analytics</p></div>
          <div className="space-y-2"><p className="text-primary-foreground">Company</p><p>About</p><p>Careers</p><p>Journal</p></div>
          <div className="space-y-2"><p className="text-primary-foreground">Legal</p><p>Privacy</p><p>Terms</p><p>Security</p></div>
        </div>
        <p aria-hidden className="select-none font-display text-[22vw] font-extrabold leading-[0.75] tracking-[-0.07em] text-primary-foreground/[0.06]">Gambit</p>
      </div>
    </footer>
  );
}

export function Landing() {
  useReveal();
  return (
    <main className="font-sans">
      <Hero />
      <Marquee />
      <Method />
      <Product />
      <Stats />
      <Customers />
      <Pricing />
      <Footer />
    </main>
  );
}
