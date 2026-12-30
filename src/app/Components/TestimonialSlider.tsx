"use client";

import { AnimatePresence, motion, useInView, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT, useCalmMotion } from "./ui/motion";
import { fill, splitWords, useSiteCopy } from "@/app/i18n";

const TESTIMONIALS = [
  {
    quote: "Great freelancer! Highly professional and delivers quality work on time. Would definitely recommend.",
    name: "Hardik Vij",
    role: "Software Engineer",
  },
  {
    quote: "Great at meeting deadlines. Excellent communication and technical knowledge. Available anytime with enthusiasm.",
    name: "AppSynergies",
    role: "Tech company",
  },
  {
    quote: "Reliable and motivated. Consistently meets targets on time and brings a fresh perspective to projects.",
    name: "Anonymous client",
    role: "Senior Software Engineer",
  },
  {
    quote: "Unmatched combination of technical expertise and creative innovation. Highly recommended.",
    name: "SMIT Hackathon",
    role: "Tech event",
  },
];

const AUTOPLAY_MS = 7000;
const pad = (n: number) => String(n).padStart(2, "0");
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

export default function TestimonialSlider(_props: { language?: Record<string, string> }) {
  const calm = useCalmMotion();
  const { t: copy, lang, dir: textDir } = useSiteCopy();
  const COPY = copy.testimonials;
  const items = TESTIMONIALS.map((q, i) => ({
    ...q,
    ...COPY.items[i],
    name: q.name === "Anonymous client" ? COPY.anonymous : q.name,
  }));
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-20% 0px -20% 0px" });
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const count = TESTIMONIALS.length;
  const go = (step: number) => setState(([i]) => [(i + step + count) % count, step]);
  const t = items[index];

  // Autoplay stops for reduced motion and pauses while hovered, focused, off-screen or in a hidden tab.
  const autoplay = !calm;
  const paused = hovered || focused || !inView || tabHidden;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) < 60 && Math.abs(info.velocity.x) < 400) return;
    go((info.offset.x < 0 ? 1 : -1) * (textDir === "rtl" ? -1 : 1));
  };

  const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;
  const reveal = (delay = 0) =>
    calm
      ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport,
          transition: { duration: 0.9, delay, ease: EASE_OUT },
        };

  const words = splitWords(t.quote, lang);
  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-stone-900/15 outline-none transition-colors hover:border-stone-900/40 hover:bg-stone-900/[0.04] focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/15 dark:hover:border-white/40 dark:hover:bg-white/[0.05]";

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-roledescription="carousel"
      aria-label={COPY.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-24 lg:px-12 2xl:px-16">
        {/* heading + controls */}
        <div className="flex flex-col">
          <motion.p {...reveal()} className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            {COPY.label}
          </motion.p>
          <motion.h2
            {...reveal(0.08)}
            className="mt-5 max-w-[14ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
          >
            {COPY.heading}
          </motion.h2>

          <motion.div {...reveal(0.16)} className="mt-10 flex items-center gap-3 lg:mt-auto">
            <button type="button" onClick={() => go(-1)} aria-label={COPY.prev} className={btn}>
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={COPY.next} className={btn}>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
            </button>
            <span className="ms-3 font-mono text-sm tabular-nums text-stone-500 dark:text-stone-400" aria-live="polite">
              <span className="text-stone-900 dark:text-stone-100">{pad(index + 1)}</span> / {pad(count)}
            </span>
          </motion.div>
        </div>

        {/* quote */}
        <motion.div {...reveal(0.12)} className="min-w-0">
          <motion.div
            drag={calm ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={onDragEnd}
            className="relative grid cursor-grab touch-pan-y active:cursor-grabbing"
          >
            <span aria-hidden className="pointer-events-none select-none text-[5rem] font-semibold leading-[0.6] text-blue-600/80 dark:text-blue-400/80">
              &ldquo;
            </span>
            {/* every quote is laid out in the same cell, so the block always fits the longest and never jumps */}
            <div className="grid">
              {items.map((q, i) => (
                <blockquote key={q.name} aria-hidden className="invisible col-start-1 row-start-1 mt-4 text-[clamp(1.35rem,2.6vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.015em]">
                  {q.quote}
                  <span className="mt-10 block h-12" data-i={i} />
                </blockquote>
              ))}
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.figure
                  key={index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={fill(COPY.slideOf, { n: index + 1, total: count })}
                  className="col-start-1 row-start-1"
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  custom={dir}
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: calm ? 0 : 0.018 } },
                    exit: (d: number) => ({ opacity: 0, x: calm ? 0 : d * -24, transition: { duration: calm ? 0.1 : 0.3, ease: EASE_OUT } }),
                  }}
                >
                  <blockquote className="mt-4 text-[clamp(1.35rem,2.6vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.015em]">
                    {words.map(({ word: w, space }, i) => (
                      <motion.span
                        key={i}
                        className="inline-block"
                        variants={
                          calm
                            ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                            : {
                                hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
                                show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE_OUT } },
                              }
                        }
                      >
                        {w}
                        {space ? "\u00A0" : ""}
                      </motion.span>
                    ))}
                  </blockquote>
                  <motion.figcaption
                    className="mt-10 flex items-center gap-4"
                    variants={
                      calm
                        ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                        : { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.25, ease: EASE_OUT } } }
                    }
                  >
                    <span
                      aria-hidden
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-stone-900 font-mono text-sm font-medium text-stone-50 dark:bg-stone-100 dark:text-stone-900"
                    >
                      {initials(t.name)}
                    </span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm text-stone-600 dark:text-stone-400">{t.role}</span>
                    </span>
                  </motion.figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* progress: one segment per quote; the active one fills over the autoplay interval */}
          <div className="mt-12 grid grid-cols-4 gap-2" aria-hidden>
            {items.map((q, i) => (
              <button
                key={q.name}
                type="button"
                tabIndex={-1}
                onClick={() => setState([i, i > index ? 1 : -1])}
                className="group relative h-6"
              >
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-stone-900/15 transition-colors group-hover:bg-stone-900/30 dark:bg-white/15 dark:group-hover:bg-white/30" />
                <span
                  key={i === index ? `active-${index}` : i}
                  onAnimationEnd={() => i === index && go(1)}
                  className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 origin-left rtl:origin-right bg-blue-600 dark:bg-blue-400 ${
                    i < index ? "scale-x-100" : i > index ? "scale-x-0" : autoplay ? "testimonial-progress" : "scale-x-100"
                  }`}
                  style={
                    i === index && autoplay
                      ? { animationDuration: `${AUTOPLAY_MS}ms`, animationPlayState: paused ? "paused" : "running" }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
