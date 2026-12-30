"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";

type Particle = {
  dx: number;
  dy: number;
  size: number;
  color: string;
  angle: number;
  spark: boolean;
};

type Burst = { id: number; x: number; y: number; particles: Particle[] };

type BurstOptions = { count?: number; spread?: number };

const COLORS = ["#3b82f6", "#22d3ee", "#8b5cf6", "#2dd4bf", "#f472b6"];
const MAX_LIVE_BURSTS = 4;
const LIFETIME_MS = 900;

function makeParticles(count: number, spread: number): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.6;
    const distance = spread * (0.55 + Math.random() * 0.6);
    return {
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
      size: 4 + Math.random() * 5,
      color: COLORS[i % COLORS.length],
      angle: (angle * 180) / Math.PI,
      spark: i % 3 === 0,
    };
  });
}

/**
 * Click "burst" effect. Particles render in a fixed, pointer-transparent layer
 * portalled to <body>, so they are never clipped by overflow or transformed
 * ancestors. Bursts are capped and cleaned up automatically.
 */
export function useParticleBurst({ disabled = false, count = 14, spread = 90 }: BurstOptions & { disabled?: boolean } = {}) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const nextId = useRef(0);
  const timers = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const burst = useCallback(
    (x: number, y: number, options: BurstOptions = {}) => {
      if (disabled) return;
      const id = ++nextId.current;
      const particles = makeParticles(options.count ?? count, options.spread ?? spread);
      setBursts((live) => [...live.slice(-(MAX_LIVE_BURSTS - 1)), { id, x, y, particles }]);
      const timer = setTimeout(() => {
        setBursts((live) => live.filter((b) => b.id !== id));
        timers.current.delete(timer);
      }, LIFETIME_MS);
      timers.current.add(timer);
    },
    [disabled, count, spread],
  );

  /** Bursts at the pointer, or at the element's centre for keyboard activation. */
  const burstFromEvent = useCallback(
    (event: MouseEvent<Element>, options?: BurstOptions) => {
      let { clientX: x, clientY: y } = event;
      if (event.detail === 0) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
      burst(x, y, options);
    },
    [burst],
  );

  const layer = bursts.length > 0 ? createPortal(<BurstLayer bursts={bursts} />, document.body) : null;

  return { burst, burstFromEvent, layer };
}

function BurstLayer({ bursts }: { bursts: Burst[] }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1300] overflow-hidden">
      {bursts.map((b) => (
        <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
          <motion.span
            className="absolute -left-6 -top-6 h-12 w-12 rounded-full border-2 border-cyan-400/70"
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 2.4, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          {b.particles.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                width: p.spark ? p.size * 2.4 : p.size,
                height: p.spark ? 2 : p.size,
                marginLeft: p.spark ? -p.size * 1.2 : -p.size / 2,
                marginTop: p.spark ? -1 : -p.size / 2,
                background: p.color,
                boxShadow: `0 0 10px ${p.color}`,
                rotate: p.spark ? p.angle : 0,
              }}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x: p.dx, y: p.dy, scale: 0, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
