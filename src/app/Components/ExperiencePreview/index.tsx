"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { EASE_OUT, useCalmMotion } from "../ui/motion";

/*
 * "Selected work": what was built and what it changed, without client or employer names.
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  label: "Selected work",
  heading: "Problems I have shipped solutions for.",
  intro: "A few systems from the last four years. Names left out, the engineering left in.",
};

const WORK = [
  {
    title: "Fraud detection pipeline",
    area: "Applied ML",
    summary:
      "An AI/ML pipeline that scores business activity and flags suspicious patterns, so fraud is caught before it becomes a loss.",
    outcome: "Fraudulent activity flagged early",
    stack: ["Python", "ML models", "AWS", "PostgreSQL"],
  },
  {
    title: "AI voice learner for enterprise",
    area: "Voice AI",
    summary:
      "A voice-first training assistant for companies. Employees talk through sales scenarios and technical topics, and the AI explains, asks follow-up questions and adapts to what they get wrong.",
    outcome: "Teams learn sales and product detail by conversation, not slide decks",
    stack: ["LLMs", "Speech-to-text", "Text-to-speech", "RAG"],
  },
  {
    title: "AI warranty claims pipeline",
    area: "Vision AI",
    summary:
      "Customers submit photos and videos with their warranty claim. The AI goes through them, spots damage and anything that looks off, and tells the team which claims are fine and which need a closer look.",
    outcome: "Claims pre-checked automatically, with suspicious ones flagged for review",
    stack: ["Python", "Computer vision", "LLMs", "AWS"],
  },
  {
    title: "Yard builder tool",
    area: "AI + estimation",
    summary:
      "Plans shipyard and cattle-yard projects and calculates the bill of materials, turning layout inputs into quantity and cost estimates.",
    outcome: "Bill of materials generated straight from the layout",
    stack: ["Python", "AI estimation", "PostgreSQL"],
  },
  {
    title: "Visual similarity search",
    area: "Computer vision",
    summary:
      "Scraped and cleaned a product catalogue, generated CLIP and ResNet-18 embeddings, and served image-to-image and text-to-image lookups from a FAISS index.",
    outcome: "Search by photo or by description, at vector-index speed",
    stack: ["CLIP", "ResNet-18", "FAISS", "Flask"],
  },
  {
    title: "RAG assistant with fallback",
    area: "LLM",
    summary:
      "A production chatbot grounded in company data through Pinecone retrieval, running on hosted models with a local model fallback when a provider is slow or down.",
    outcome: "Answers keep flowing through provider outages",
    stack: ["LangChain", "OpenAI", "Gemini", "Pinecone"],
  },
  {
    title: "Live fleet tracking",
    area: "Real-time",
    summary:
      "Geofencing, speed monitoring and curfew rules built on Haversine distance and ray casting, streamed to parents and operators over WebSockets.",
    outcome: "Live location and alerts on every trip",
    stack: ["Node.js", "WebSockets", "PostgreSQL", "Google Maps"],
  },
  {
    title: "Custom ERP platform",
    area: "Full stack",
    summary:
      "Inventory, reporting dashboards and workflow automation behind role-based APIs, designed with the operations team that uses it every day.",
    outcome: "60% gain in operational efficiency",
    stack: ["React", "Node.js", "Express", "PostgreSQL"],
  },
  {
    title: "Performance-first web apps",
    area: "Frontend",
    summary: "SEO-focused React and Gatsby builds with image, bundle and rendering work aimed squarely at load time.",
    outcome: "Page load times cut by 50%",
    stack: ["React", "Gatsby", "SEO"],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function ExperiencePreview(_props: { language?: Record<string, string> }) {
  const calm = useCalmMotion();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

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

  return (
    <section
      id="work"
      dir="ltr"
      lang="en"
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-24">
          <div>
            <motion.p
              {...reveal()}
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400"
            >
              {COPY.label}
            </motion.p>
            <motion.h2
              {...reveal(0.08)}
              className="mt-5 max-w-[18ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
            >
              {COPY.heading}
            </motion.h2>
          </div>
          <motion.p {...reveal(0.16)} className="max-w-md leading-relaxed text-stone-600 dark:text-stone-400 sm:text-lg">
            {COPY.intro}
          </motion.p>
        </div>

        <ul className="mt-14 border-b border-stone-900/10 dark:border-white/10">
          {WORK.map((w, i) => {
            const isOpen = open === i;
            const panelId = `${uid}-panel-${i}`;
            return (
              <motion.li
                key={w.title}
                {...reveal(Math.min(i, 4) * 0.05)}
                className="group relative border-t border-stone-900/10 dark:border-white/10"
              >
                {/* accent line grows across the top edge of the open row */}
                <motion.span
                  aria-hidden
                  className="absolute left-0 top-[-1px] h-px w-full origin-left bg-blue-600 dark:bg-blue-400"
                  initial={false}
                  animate={{ scaleX: isOpen ? 1 : 0 }}
                  transition={calm ? { duration: 0 } : { duration: 0.7, ease: EASE_OUT }}
                />

                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-4 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:grid-cols-[3.5rem_minmax(0,1fr)_12rem_auto] sm:py-8"
                  >
                    <span
                      className={`font-mono text-sm tabular-nums transition-colors duration-300 ${
                        isOpen ? "text-blue-600 dark:text-blue-400" : "text-stone-400 dark:text-stone-500"
                      }`}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="text-xl font-semibold tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 sm:text-[1.65rem] motion-reduce:transition-none">
                      {w.title}
                    </span>
                    <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 sm:block">
                      {w.area}
                    </span>
                    <span
                      aria-hidden
                      className={`grid h-9 w-9 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "rotate-45 border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900"
                          : "border-stone-900/15 text-stone-600 group-hover:border-stone-900/40 dark:border-white/15 dark:text-stone-300 dark:group-hover:border-white/40"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      key="panel"
                      initial={calm ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={calm ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={calm ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={calm ? { duration: 0.15 } : { duration: 0.55, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-9 pl-[calc(2.25rem+1rem)] sm:pl-[calc(3.5rem+1rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
                        <p className="max-w-2xl leading-relaxed text-stone-600 dark:text-stone-400 sm:text-lg">{w.summary}</p>
                        <div>
                          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                            Outcome
                          </p>
                          <p className="mt-2 text-lg font-semibold leading-snug">{w.outcome}</p>
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {w.stack.map((s) => (
                              <li
                                key={s}
                                className="rounded-full border border-stone-900/10 px-3 py-1 text-xs font-medium text-stone-600 dark:border-white/10 dark:text-stone-400"
                              >
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
