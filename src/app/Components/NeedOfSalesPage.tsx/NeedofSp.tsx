"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParticleBurst } from "../ui/ParticleBurst";
import { EASE_OUT, useCalmMotion } from "../ui/motion";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  label: "Have something in mind?",
  headingLead: "A product that needs to scale, or an AI feature that needs to",
  headingAccent: "ship?",
  body: "Tell me what you are building. I usually reply within a day with questions, a rough plan and an honest view on what it takes.",
  cta: "Start a conversation",
  copy: "Copy email",
  copied: "Copied",
};

const EMAIL = "bilalahmedfarooqi03@gmail.com";
const WHATSAPP = "https://wa.link/zlze49";

const NeedofSp = (_props: { language?: Record<string, string> }) => {
  const calm = useCalmMotion();
  const { burstFromEvent, layer } = useParticleBurst({ disabled: calm });
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      burstFromEvent(e, { count: 10, spread: 55 });
      setCopied(true);
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (insecure context, permissions): fall back to the mail client.
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const viewport = { once: true, margin: "0px 0px -15% 0px" } as const;
  const reveal = (delay = 0) =>
    calm
      ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport,
          transition: { duration: 0.9, delay, ease: EASE_OUT },
        };

  const words = COPY.headingLead.split(" ");
  // Words sit inside overflow-hidden masks, so they are animated from the parent heading:
  // an element translated fully out of its clip would never report itself as in view.
  const wordVariants = (delay: number) =>
    calm
      ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
      : { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.85, delay, ease: EASE_OUT } } };

  return (
    <section id="start-project" dir="ltr" lang="en" className="relative w-full scroll-mt-24 py-10 text-stone-900 dark:text-stone-100 sm:py-14">
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
        <div className="relative overflow-hidden rounded-[2rem] border border-stone-900/10 bg-[#efedeb] px-6 py-14 dark:border-white/10 dark:bg-[#222427] sm:px-12 sm:py-20 lg:px-16">
          {/* faint dot field, fades toward the text */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(28_25_23/0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_80%_at_100%_100%,#000,transparent_70%)] dark:[background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)]"
          />

          <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
            <div className="min-w-0">
              <motion.p
                {...reveal()}
                className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400"
              >
                {COPY.label}
              </motion.p>

              <motion.h2 initial="hidden" whileInView="show" viewport={viewport} className="mt-6 max-w-[22ch] text-[clamp(1.9rem,3.8vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                {words.map((w, i) => (
                  <span key={i} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <motion.span
                      className="inline-block"
                      variants={wordVariants(i * 0.035)}
                    >
                      {w}
                    </motion.span>
                    {"\u00A0"}
                  </span>
                ))}
                <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <motion.span
                    className="inline-block text-blue-600 dark:text-blue-400"
                    variants={wordVariants(words.length * 0.035)}
                  >
                    {COPY.headingAccent}
                  </motion.span>
                </span>
              </motion.h2>
            </div>

            <div className="min-w-0">
              <motion.p {...reveal(0.2)} className="max-w-md leading-relaxed text-stone-600 dark:text-stone-400 sm:text-lg">
                {COPY.body}
              </motion.p>

              <motion.div {...reveal(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
                <motion.a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => burstFromEvent(e, { count: 14, spread: 80 })}
                  whileTap={calm ? undefined : { scale: 0.97 }}
                  className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-stone-900 px-6 text-[0.95rem] font-medium text-stone-50 outline-none transition-colors hover:bg-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#efedeb] dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-blue-400 dark:focus-visible:ring-offset-[#222427]"
                >
                  {COPY.cta}
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </motion.a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-12 max-w-full items-center gap-2.5 rounded-full border border-stone-900/15 px-5 text-[0.95rem] font-medium outline-none transition-colors hover:border-stone-900/30 hover:bg-stone-900/[0.04] focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/15 dark:hover:border-white/30 dark:hover:bg-white/[0.05]"
                >
                  <span className="relative grid h-4 w-4 place-items-center" aria-hidden>
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.span
                        key={copied ? "ok" : "copy"}
                        initial={calm ? false : { opacity: 0, scale: 0.5, rotate: -30 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.25 }}
                        className="col-start-1 row-start-1"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="min-w-0 truncate font-mono text-sm">{EMAIL}</span>
                  <span className="sr-only" aria-live="polite">
                    {copied ? COPY.copied : COPY.copy}
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      {layer}
    </section>
  );
};

export default NeedofSp;
