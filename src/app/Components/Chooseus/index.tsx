"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT, useCalmMotion } from "../ui/motion";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  label: "How I work",
  heading: "Engineering that holds up when real users arrive.",
  intro:
    "The habits behind the products I ship. Less about frameworks, more about what keeps a system fast, correct and easy to change a year later.",
};

const PRINCIPLES = [
  {
    title: "Design for scale before it hurts",
    body: "Queues, load balancing and indexed queries planned up front, so a traffic spike is a graph, not an outage.",
    tags: ["Kafka", "Load balancing", "Query tuning"],
  },
  {
    title: "AI that earns its place",
    body: "LLMs, RAG and vector search wired into real workflows, with fallbacks for when a model is slow or wrong.",
    tags: ["RAG", "Vector search", "Model fallback"],
  },
  {
    title: "Own the whole path",
    body: "Schema, APIs, UI, deployment and access control. Fewer hand-offs means fewer things fall through the cracks.",
    tags: ["Full stack", "RBAC", "Real-time"],
  },
  {
    title: "Ship, observe, harden",
    body: "CI/CD, containers and proper logging from day one, so problems are found by dashboards before users.",
    tags: ["CI/CD", "Docker", "Grafana + Loki"],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function WhyChooseMe(_props: { language?: Record<string, string> }) {
  const calm = useCalmMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // Progress through the list, smoothed with a spring.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  // The item crossing the middle band of the viewport is the active one.
  useEffect(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;
  const reveal = (delay = 0) =>
    calm
      ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport,
          transition: { duration: 0.9, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="why-choose-me"
      dir="ltr"
      lang="en"
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-12 2xl:px-16">
        {/* pinned heading column */}
        <div className="lg:sticky lg:top-28 lg:self-start lg:py-6">
          <motion.p
            {...reveal()}
            className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400"
          >
            {COPY.label}
          </motion.p>
          <motion.h2
            {...reveal(0.08)}
            className="mt-5 max-w-[16ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
          >
            {COPY.heading}
          </motion.h2>
          <motion.p
            {...reveal(0.16)}
            className="mt-5 max-w-md leading-relaxed text-stone-600 dark:text-stone-400 sm:text-lg"
          >
            {COPY.intro}
          </motion.p>

          {/* progress, desktop only (on mobile the list reads top to bottom) */}
          <motion.div {...reveal(0.24)} aria-hidden className="mt-12 hidden items-center gap-4 lg:flex">
            <span className="relative grid h-5 overflow-hidden font-mono text-sm tabular-nums">
              {PRINCIPLES.map((_, i) => (
                <motion.span
                  key={i}
                  className="col-start-1 row-start-1"
                  initial={false}
                  animate={{ y: `${(i - active) * 100}%`, opacity: i === active ? 1 : 0 }}
                  transition={calm ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT }}
                >
                  {pad(i + 1)}
                </motion.span>
              ))}
            </span>
            <span className="relative h-px w-40 bg-stone-900/15 dark:bg-white/15">
              <motion.span
                className="absolute inset-0 origin-left bg-blue-600 dark:bg-blue-400"
                style={{ scaleX: calm ? scrollYProgress : progress }}
              />
            </span>
            <span className="font-mono text-sm tabular-nums text-stone-400 dark:text-stone-500">{pad(PRINCIPLES.length)}</span>
          </motion.div>
        </div>

        {/* principles */}
        <ol ref={listRef} className="relative lg:pb-[20vh]">
          {PRINCIPLES.map((p, i) => {
            const isActive = active === i;
            return (
              <li
                key={p.title}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                className="relative"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-stone-900/10 dark:bg-white/10" />
                <motion.span
                  aria-hidden
                  className="absolute left-0 top-0 h-px w-full origin-left bg-blue-600 dark:bg-blue-400"
                  initial={false}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={calm ? { duration: 0 } : { duration: 0.7, ease: EASE_OUT }}
                />

                <motion.div {...reveal()}>
                  <div
                    className={`grid grid-cols-[2.25rem_1fr] gap-x-4 py-9 transition-opacity duration-500 sm:grid-cols-[3.5rem_1fr] sm:py-12 lg:min-h-[38vh] ${
                      isActive ? "opacity-100" : "lg:opacity-40"
                    }`}
                  >
                    <span
                      className={`pt-1.5 font-mono text-sm tabular-nums transition-colors duration-500 ${
                        isActive ? "text-blue-600 dark:text-blue-400" : "text-stone-400 dark:text-stone-500"
                      }`}
                    >
                      {pad(i + 1)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
                      <p className="mt-3 max-w-xl leading-relaxed text-stone-600 dark:text-stone-400">{p.body}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-stone-900/10 px-3 py-1 text-xs font-medium text-stone-600 dark:border-white/10 dark:text-stone-400"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default WhyChooseMe;
