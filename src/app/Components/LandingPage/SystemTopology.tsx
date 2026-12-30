"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/*
 * Hero backdrop: a live-looking production topology.
 * Requests flow client → gateway → services → AI pipeline / queue → stores,
 * responses flow back, edge latencies tick, and a log tail streams underneath.
 *
 * - Packets use native SVG <animateMotion>: smooth and off the main thread.
 * - Everything pauses when the hero is off-screen or the tab is hidden.
 * - Calm mode (reduced motion / slow device) renders a static diagram.
 * - Decorative only: aria-hidden, pointer-events none.
 */

type NodeDef = { id: string; label: string; x: number; y: number; kind?: "ai" | "store" | "edge" };

const W = 820;
const H = 470;
const NW = 124; // node width
const NH = 34; // node height

const NODES: NodeDef[] = [
  { id: "client", label: "client", x: 70, y: 235, kind: "edge" },
  { id: "gateway", label: "api-gateway", x: 230, y: 235 },
  { id: "auth", label: "auth", x: 400, y: 95 },
  { id: "api", label: "core-api", x: 400, y: 235 },
  { id: "queue", label: "kafka", x: 400, y: 375 },
  { id: "rag", label: "rag-pipeline", x: 575, y: 165, kind: "ai" },
  { id: "worker", label: "workers ×4", x: 575, y: 375 },
  { id: "llm", label: "llm", x: 750, y: 60, kind: "ai" },
  { id: "vector", label: "vector-db", x: 750, y: 220, kind: "store" },
  { id: "db", label: "postgres", x: 750, y: 375, kind: "store" },
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

type EdgeDef = {
  from: string;
  to: string;
  /** base latency in ms, shown on the edge */
  ms?: number;
  /** request travel time in seconds */
  dur: number;
  ai?: boolean;
  reply?: boolean;
};

const EDGES: EdgeDef[] = [
  { from: "client", to: "gateway", dur: 1.6, reply: true },
  { from: "gateway", to: "auth", ms: 3, dur: 1.4 },
  { from: "gateway", to: "api", ms: 11, dur: 1.5, reply: true },
  { from: "api", to: "rag", ms: 18, dur: 1.6, ai: true, reply: true },
  { from: "api", to: "queue", ms: 2, dur: 1.3 },
  { from: "rag", to: "llm", ms: 420, dur: 2.4, ai: true, reply: true },
  { from: "rag", to: "vector", ms: 9, dur: 1.4, ai: true, reply: true },
  { from: "queue", to: "worker", dur: 1.5 },
  { from: "worker", to: "db", ms: 4, dur: 1.4 },
];

function edgePath(e: EdgeDef) {
  const a = byId[e.from];
  const b = byId[e.to];
  const x1 = a.x + NW / 2;
  const x2 = b.x - NW / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}`;
}

function edgeMid(e: EdgeDef) {
  const a = byId[e.from];
  const b = byId[e.to];
  return { x: (a.x + NW / 2 + b.x - NW / 2) / 2, y: (a.y + b.y) / 2 };
}

const fmtMs = (v: number) => (v >= 100 ? `${Math.round(v)}ms` : `${v.toFixed(v < 10 ? 1 : 0)}ms`);

const LOGS = [
  { lvl: "INF", text: "POST /v1/chat 200 · 612ms" },
  { lvl: "INF", text: "rag.retrieve top_k=8 · 9ms" },
  { lvl: "INF", text: "llm.generate tokens=418 · 431ms" },
  { lvl: "INF", text: "kafka order.created → worker-2" },
  { lvl: "DBG", text: "cache hit embeddings · 1.8ms" },
  { lvl: "INF", text: "GET /v1/tracking/live 101 ws" },
  { lvl: "WRN", text: "llm p95 > 800ms · fallback=local" },
  { lvl: "INF", text: "pg tx commit · 3.9ms" },
  { lvl: "INF", text: "fraud.score=0.07 · pass" },
  { lvl: "INF", text: "deploy api@v2.14.0 · healthy" },
];

function useActive(ref: React.RefObject<HTMLElement | null>, calm: boolean) {
  const [active, setActive] = useState(!calm);
  useEffect(() => {
    if (calm) {
      setActive(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    let inView = true;
    const update = () => setActive(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref, calm]);
  return active;
}

function LogTail({ active }: { active: boolean }) {
  const [lines, setLines] = useState(() =>
    LOGS.slice(0, 3).map((l, i) => ({ ...l, id: i, t: "" })),
  );
  const next = useRef(3);

  useEffect(() => {
    if (!active) return;
    const stamp = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
    const timer = setInterval(() => {
      const n = next.current++;
      const l = LOGS[n % LOGS.length];
      setLines((prev) => [...prev.slice(-2), { ...l, id: n, t: stamp() }]);
    }, 1400);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <ul className="relative h-[4.25rem] space-y-1 overflow-hidden font-mono text-[11px] leading-5">
      <AnimatePresence initial={false} mode="popLayout">
        {lines.map((l) => (
          <motion.li
            key={l.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-2 whitespace-nowrap"
          >
            <span className="w-14 shrink-0 text-stone-400 dark:text-stone-500">{l.t || "··:··:··"}</span>
            <span
              className={
                l.lvl === "WRN"
                  ? "text-amber-600 dark:text-amber-400"
                  : l.lvl === "DBG"
                    ? "text-stone-400 dark:text-stone-500"
                    : "text-emerald-600 dark:text-emerald-400"
              }
            >
              {l.lvl}
            </span>
            <span className="text-stone-600 dark:text-stone-400">{l.text}</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export default function SystemTopology({ calm }: { calm: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const latencyRefs = useRef<(SVGTextElement | null)[]>([]);
  const p95Ref = useRef<HTMLSpanElement>(null);
  const rpsRef = useRef<HTMLSpanElement>(null);
  const active = useActive(wrapRef, calm);

  // pause / resume SMIL animations with visibility
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || calm) return;
    if (active) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [active, calm]);

  // tick latencies and header metrics without re-rendering
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => {
      EDGES.forEach((e, i) => {
        const el = latencyRefs.current[i];
        if (!el || !e.ms) return;
        const jitter = e.ms * (0.75 + Math.random() * 0.5);
        el.textContent = fmtMs(jitter);
      });
      if (p95Ref.current) p95Ref.current.textContent = `${Math.round(540 + Math.random() * 120)}ms`;
      if (rpsRef.current) rpsRef.current.textContent = `${(1.1 + Math.random() * 0.4).toFixed(2)}k`;
    }, 1300);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <div
      ref={wrapRef}
      dir="ltr"
      aria-hidden
      className="pointer-events-none relative hidden w-full select-none lg:block"
    >
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: calm ? 0.3 : 1.4, delay: calm ? 0 : 0.6 }}
      >
        {/* header metrics */}
        <div className="mb-3 flex items-center justify-end gap-5 pr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-500">
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="hero-pulse absolute inset-0 rounded-full bg-emerald-500" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            prod · healthy
          </span>
          <span>
            rps <span ref={rpsRef} className="text-stone-700 dark:text-stone-300">1.24k</span>
          </span>
          <span>
            p95 <span ref={p95Ref} className="text-stone-700 dark:text-stone-300">586ms</span>
          </span>
        </div>

        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible">
          <defs>
            <radialGradient id="topo-glow">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <pattern id="topo-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" className="fill-stone-900/[0.07] dark:fill-white/[0.06]" />
            </pattern>
          </defs>

          <rect x="0" y="0" width={W} height={H} fill="url(#topo-dots)" />

          {/* ai pipeline boundary */}
          <rect
            x={575 - NW / 2 - 22}
            y={22}
            width={750 + NW / 2 - (575 - NW / 2) + 44}
            height={240}
            rx="14"
            className="fill-blue-500/[0.03] stroke-blue-500/30 dark:fill-blue-400/[0.04] dark:stroke-blue-400/25"
            strokeDasharray="4 6"
          />
          <text x={575 - NW / 2 - 10} y={42} className="fill-blue-600/80 font-mono text-[10px] uppercase tracking-[0.16em] dark:fill-blue-400/80">
            ai pipeline
          </text>

          {/* edges */}
          {EDGES.map((e, i) => (
            <path
              key={`p-${i}`}
              id={`topo-edge-${i}`}
              d={edgePath(e)}
              fill="none"
              strokeWidth="1.25"
              className={e.ai ? "stroke-blue-500/40 dark:stroke-blue-400/35" : "stroke-stone-900/20 dark:stroke-white/15"}
            />
          ))}

          {/* latency labels */}
          {EDGES.map((e, i) => {
            if (!e.ms) return null;
            const m = edgeMid(e);
            return (
              <g key={`l-${i}`} transform={`translate(${m.x} ${m.y - 9})`}>
                <rect x="-24" y="-9" width="48" height="16" rx="8" className="fill-[#e7e5e4] dark:fill-[#1c1e21]" />
                <text
                  ref={(el) => {
                    latencyRefs.current[i] = el;
                  }}
                  textAnchor="middle"
                  y="3"
                  className={`font-mono text-[10px] tabular-nums ${
                    e.ms >= 100 ? "fill-amber-600 dark:fill-amber-400" : "fill-stone-500 dark:fill-stone-400"
                  }`}
                >
                  {fmtMs(e.ms)}
                </text>
              </g>
            );
          })}

          {/* packets */}
          {!calm &&
            EDGES.map((e, i) => (
              <g key={`k-${i}`}>
                {[0, 1].map((n) => (
                  <g key={n} className={e.ai ? "text-blue-500 dark:text-blue-400" : "text-stone-700 dark:text-stone-300"}>
                    <circle r="7" fill="url(#topo-glow)" />
                    <circle r="2.4" fill="currentColor" />
                    <animateMotion
                      dur={`${e.dur * 2}s`}
                      begin={`${(i * 0.37 + n * e.dur) % (e.dur * 2)}s`}
                      repeatCount="indefinite"
                      keyPoints="0;1;1"
                      keyTimes="0;0.5;1"
                      calcMode="spline"
                      keySplines="0.45 0 0.25 1; 0 0 1 1"
                    >
                      <mpath href={`#topo-edge-${i}`} />
                    </animateMotion>
                  </g>
                ))}
                {e.reply && (
                  <g className="text-teal-500 dark:text-teal-400">
                    <circle r="6" fill="url(#topo-glow)" />
                    <circle r="2" fill="currentColor" />
                    <animateMotion
                      dur={`${e.dur * 2}s`}
                      begin={`${(i * 0.37 + e.dur * 0.5) % (e.dur * 2)}s`}
                      repeatCount="indefinite"
                      keyPoints="1;0;0"
                      keyTimes="0;0.5;1"
                      calcMode="spline"
                      keySplines="0.45 0 0.25 1; 0 0 1 1"
                    >
                      <mpath href={`#topo-edge-${i}`} />
                    </animateMotion>
                  </g>
                )}
              </g>
            ))}

          {/* nodes */}
          {NODES.map((n, i) => (
            <g key={n.id} transform={`translate(${n.x - NW / 2} ${n.y - NH / 2})`}>
              <rect
                width={NW}
                height={NH}
                rx="9"
                strokeWidth="1"
                className={
                  n.kind === "ai"
                    ? "fill-[#eef2f9] stroke-blue-500/45 dark:fill-[#18202e] dark:stroke-blue-400/40"
                    : "fill-[#efedeb] stroke-stone-900/20 dark:fill-[#222427] dark:stroke-white/15"
                }
              />
              <circle
                cx="15"
                cy={NH / 2}
                r="3"
                className={`fill-emerald-500 ${calm ? "" : "topo-blink"}`}
                style={{ animationDelay: `${i * 0.43}s` }}
              />
              <text x="27" y={NH / 2 + 4} className="fill-stone-700 font-mono text-[12px] dark:fill-stone-300">
                {n.label}
              </text>
              {n.kind === "store" && (
                <text x={NW - 10} y={NH / 2 + 4} textAnchor="end" className="fill-stone-400 font-mono text-[9px] dark:fill-stone-500">
                  db
                </text>
              )}
              {n.kind === "ai" && (
                <text x={NW - 10} y={NH / 2 + 4} textAnchor="end" className="fill-blue-500/80 font-mono text-[9px] dark:fill-blue-400/80">
                  ai
                </text>
              )}
            </g>
          ))}
        </svg>

        {/* log tail */}
        <div className="ml-auto mt-3 hidden w-full max-w-[22rem] overflow-hidden rounded-xl border border-stone-900/10 bg-[#efedeb]/80 px-4 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-[#222427]/80 xl:block">
          <p className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400 dark:text-stone-500">
            <span>logs · core-api</span>
            <span>tail -f</span>
          </p>
          <LogTail active={active} />
        </div>
      </motion.div>
    </div>
  );
}
