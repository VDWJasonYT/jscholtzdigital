import { useEffect, useState, type KeyboardEvent } from "react";

const STEPS = [
  { id: "enquiry", label: "Enquiry", body: "A person sends a message, a booking, or a support question." },
  { id: "agent", label: "AI agent", body: "The agent follows the workflow it was given. No agent is running on this site. All five are in development." },
  { id: "system", label: "Business system", body: "The illustration shows a hand-off to a system such as email, a calendar, or a helpdesk. Nothing is connected here." },
  { id: "outcome", label: "Outcome", body: "A person reviews the result. Approval before a sensitive action is planned, not live." },
];

function cube(cx: number, cy: number, w: number) {
  const h = w * 0.56;
  const d = w * 1.02;
  const top = `${cx},${cy} ${cx + w},${cy + h} ${cx},${cy + h * 2} ${cx - w},${cy + h}`;
  const left = `${cx - w},${cy + h} ${cx},${cy + h * 2} ${cx},${cy + h * 2 + d} ${cx - w},${cy + h + d}`;
  const right = `${cx + w},${cy + h} ${cx},${cy + h * 2} ${cx},${cy + h * 2 + d} ${cx + w},${cy + h + d}`;
  const core = w * 0.46;
  const ch = h * 0.46;
  const inner = `${cx},${cy + h * 0.55} ${cx + core},${cy + h + ch * 0.15} ${cx},${cy + h * 1.45} ${cx - core},${cy + h + ch * 0.15}`;
  return { top, left, right, inner, labelY: cy + h * 2 + d + 22 };
}

const CUBES = [
  { ...cube(128, 168, 52), id: "enquiry" },
  { ...cube(330, 78, 74), id: "agent" },
  { ...cube(560, 58, 56), id: "system" },
  { ...cube(590, 248, 56), id: "outcome" },
];

const PATHS = [
  "M188 230 C 240 210, 250 180, 286 168",
  "M390 150 C 450 120, 490 110, 520 130",
  "M390 210 C 460 250, 510 280, 548 300",
];

export function HeroVisual() {
  const [step, setStep] = useState(1);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || pinned) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 4200);
    return () => window.clearInterval(id);
  }, [pinned]);

  function select(index: number) {
    setPinned(true);
    setStep(index);
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    setPinned(true);
    setStep((s) => (e.key === "ArrowRight" ? (s + 1) % STEPS.length : (s + STEPS.length - 1) % STEPS.length));
  }

  const active = STEPS[step].id;

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[28px] bg-[#07101c] ring-1 ring-white/10">
        <svg viewBox="0 0 760 460" role="img" aria-label="Illustration of an enquiry reaching an AI agent, then a business system and an outcome. No agent is running." className="block h-auto w-full">
          <defs>
            <filter id="hero-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="glass-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d7ecff" stopOpacity="0.28" />
              <stop offset="1" stopColor="#4DA3FF" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <g opacity="0.45" stroke="#1A6FD0" strokeWidth="1" fill="none">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`h${i}`} x1="36" y1={300 + i * 18} x2="730" y2={248 + i * 18} />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`d${i}`} x1={40 + i * 90} y1="250" x2={120 + i * 90} y2="430" />
            ))}
          </g>
          <g fill="none" strokeLinecap="round" filter="url(#hero-glow)">
            {PATHS.map((d, i) => (
              <path key={d} d={d} className="flow-path" stroke={i === 0 && active === "enquiry" || (i === 1 && (active === "agent" || active === "system")) || (i === 2 && (active === "agent" || active === "outcome")) ? "#7ec4ff" : "#1A6FD0"} strokeWidth={active === "agent" || i === step - 1 ? 2.4 : 1.6} opacity={active === "agent" ? 1 : 0.85} />
            ))}
          </g>
          {CUBES.map((c) => {
            const on = c.id === active;
            return (
              <g key={c.id} onClick={() => select(STEPS.findIndex((s) => s.id === c.id))} className="cursor-pointer" opacity={on || active === "agent" ? 1 : 0.72}>
                <polygon points={c.left} fill={on ? "rgba(26,111,208,0.38)" : "rgba(14,28,48,0.92)"} stroke="#4DA3FF" strokeOpacity={on ? 0.95 : 0.45} />
                <polygon points={c.right} fill={on ? "rgba(77,163,255,0.22)" : "rgba(10,22,40,0.92)"} stroke="#4DA3FF" strokeOpacity={on ? 0.95 : 0.4} />
                <polygon points={c.top} fill="url(#glass-top)" stroke="#9fd0ff" strokeOpacity={on ? 1 : 0.55} strokeWidth={on ? 1.6 : 1} />
                <polygon points={c.inner} fill="none" stroke="#7ec4ff" strokeOpacity={on ? 0.95 : 0.4} />
                <text x={c.id === "agent" ? 330 : c.id === "enquiry" ? 128 : c.id === "system" ? 560 : 590} y={c.labelY} textAnchor="middle" fill="#d7ecff" fontSize="13" fontFamily="Inter Variable, sans-serif">
                  {STEPS.find((s) => s.id === c.id)?.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-4" role="group" aria-label="Illustration steps" onKeyDown={onKey}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={step === i}
              onClick={() => select(i)}
              className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[12px] font-semibold transition sm:text-[13px] ${step === i ? "bg-white text-ink" : "bg-white/10 text-white hover:bg-white/15"}`}
            >
              {i + 1}. {s.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 min-h-[3.2rem] text-[14px] leading-relaxed text-white/75">{STEPS[step].body}</p>
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-light">Illustration only. Agents are in development.</p>
      </div>
    </div>
  );
}
