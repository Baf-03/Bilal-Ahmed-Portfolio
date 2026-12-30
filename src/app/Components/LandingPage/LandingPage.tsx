"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Fragment, useEffect, useRef, type MouseEvent } from "react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { useParticleBurst } from "../ui/ParticleBurst";
import { EASE_OUT, scrollToSection, useCalmMotion } from "../ui/motion";
import SystemTopology from "./SystemTopology";
import "./hero.css";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  headlineLead: "I build software and AI products that hold up in",
  headlineAccent: "production.",
  intro:
    "4+ years taking products from architecture to launch: full-stack apps, real-time services and LLM pipelines. Right now I lead AI workflows and AWS infrastructure.",
  ctaWork: "See my work",
  ctaContact: "Get in touch",
};

const STACK = [
  "React", "Next.js", "WebSockets", "Node.js", "NestJS", "TypeScript", "Python", "PostgreSQL", "Kafka",
  "AWS", "Docker", "LangChain", "RAG", "LLM integration", "Vector search", "Embeddings", "AWS Bedrock",
  "Fine-tuning", "Computer vision",
];

const SOCIALS = [
  { href: "https://github.com/Baf-03", label: "GitHub", Icon: FiGithub },
  { href: "https://www.linkedin.com/in/bilal-ahmed-a94229241/", label: "LinkedIn", Icon: FiLinkedin },
];

/** Words rise out of a clipping mask, one after another. */
function MaskedWords({ text, calm, start, step = 0.045 }: { text: string; calm: boolean; start: number; step?: number }) {
  return (
    <>
      {text.split(" ").map((word, i, all) => (
        <Fragment key={i}>
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              initial={calm ? { opacity: 0 } : { y: "110%" }}
              animate={calm ? { opacity: 1 } : { y: "0%" }}
              transition={calm ? { duration: 0.3 } : { duration: 0.9, delay: start + i * step, ease: EASE_OUT }}
            >
              {word}
            </motion.span>
          </span>
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}


function LandingPage(_props: { language?: Record<string, string> }) {
  const calm = useCalmMotion();
  const { burst, burstFromEvent, layer } = useParticleBurst({ disabled: calm });
  const accentEnd = useRef<HTMLSpanElement>(null);

  const headlineWords = COPY.headlineLead.split(" ").length;
  const accentStart = 0.15 + headlineWords * 0.045;
  const underlineDelay = accentStart + 0.35;
  const underlineDuration = 0.8;

  // The one "burst" moment: sparks fly off the end of the underline as it finishes drawing.
  useEffect(() => {
    if (calm) return;
    const timer = setTimeout(() => {
      const rect = accentEnd.current?.getBoundingClientRect();
      if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) return;
      burst(rect.right, rect.bottom, { count: 12, spread: 70 });
    }, (underlineDelay + underlineDuration - 0.1) * 1000);
    return () => clearTimeout(timer);
  }, [calm, burst, underlineDelay]);

  const goTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    burstFromEvent(e, { count: 14, spread: 80 });
    // Lower sections are lazy-loaded; if the target is not mounted yet, the hash link still navigates.
    if (scrollToSection(id, calm)) e.preventDefault();
  };

  const fadeUp = (delay: number) =>
    calm
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="about"
      dir="ltr"
      lang="en"
      className={`relative isolate w-full pt-28 text-stone-900 dark:text-stone-100 sm:pt-32 lg:pt-36 ${calm ? "hero-calm" : ""}`}
    >
      <div className="relative mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
        {/* headline */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] xl:gap-16">
        <div className="min-w-0">
        <h1 className="max-w-[14ch] text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
          <MaskedWords text={COPY.headlineLead} calm={calm} start={0.15} />{" "}
          <span className="relative inline-block whitespace-nowrap">
            <MaskedWords text={COPY.headlineAccent} calm={calm} start={accentStart} />
            <svg
              aria-hidden
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-[0.06em] left-0 h-[0.16em] w-full overflow-visible text-blue-600 dark:text-blue-400"
            >
              <motion.path
                d="M2 8 C 60 3, 140 2, 200 5 S 280 9, 298 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                initial={calm ? { pathLength: 1, opacity: 0 } : { pathLength: 0 }}
                animate={calm ? { pathLength: 1, opacity: 1 } : { pathLength: 1 }}
                transition={calm ? { duration: 0.3 } : { duration: underlineDuration, delay: underlineDelay, ease: [0.65, 0, 0.35, 1] }}
              />
            </svg>
            <span ref={accentEnd} aria-hidden className="absolute bottom-0 right-0 h-px w-px" />
          </span>
        </h1>
          {/* intro + actions */}
          <div className="mt-10">
            <motion.p
              {...fadeUp(accentStart + 0.2)}
              className="max-w-[34rem] text-lg leading-relaxed text-stone-600 dark:text-stone-400 sm:text-xl sm:leading-relaxed"
            >
              {COPY.intro}
            </motion.p>

            <motion.div {...fadeUp(accentStart + 0.3)} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <motion.a
                href="#work"
                onClick={goTo("work")}
                whileTap={calm ? undefined : { scale: 0.97 }}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-stone-900 px-6 text-[0.95rem] font-medium text-stone-50 outline-none transition-colors hover:bg-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-200 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-blue-400 dark:focus-visible:ring-offset-[#1c1e21]"
              >
                {COPY.ctaWork}
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </motion.a>

              <a
                href="#contact"
                onClick={goTo("contact")}
                className="hero-link pb-0.5 text-[0.95rem] font-medium outline-none focus-visible:text-blue-600"
              >
                {COPY.ctaContact}
              </a>

              <span className="flex items-center gap-1">
                {SOCIALS.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    onClick={(e) => burstFromEvent(e, { count: 8, spread: 50 })}
                    className="grid h-11 w-11 place-items-center rounded-full text-lg text-stone-500 outline-none transition-colors hover:bg-stone-900/5 hover:text-stone-900 focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <Icon aria-hidden />
                  </a>
                ))}
              </span>
            </motion.div>

            {/* certification proof, right under the actions */}
            <motion.a
              href="#education"
              onClick={(e) => {
                if (scrollToSection("education", calm)) e.preventDefault();
              }}
              {...fadeUp(accentStart + 0.45)}
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-stone-900/10 bg-white/60 py-1.5 pl-1.5 pr-4 outline-none backdrop-blur transition-colors hover:border-stone-900/25 focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/25"
            >
              <Image src="/certs/aws-saa-badge.png" alt="" width={36} height={36} className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[-8deg]" />
              <span className="leading-tight">
                <span className="block text-sm font-semibold">AWS Certified Solutions Architect</span>
                <span className="block text-xs text-stone-500 dark:text-stone-400">Associate · 2026</span>
              </span>
            </motion.a>
          </div>
        </div>
        <SystemTopology calm={calm} />
        </div>

        {/* scroll cue: tells visitors there is more below */}
        <motion.a
          href="#why-choose-me"
          onClick={(e) => {
            if (scrollToSection("why-choose-me", calm)) e.preventDefault();
          }}
          {...fadeUp(accentStart + 0.9)}
          className="group mx-auto mt-14 flex w-fit flex-col items-center gap-3 text-stone-500 outline-none transition-colors hover:text-stone-900 focus-visible:text-blue-600 dark:text-stone-400 dark:hover:text-white"
        >
          <span aria-hidden className="relative flex h-10 w-6 justify-center rounded-full border-[1.5px] border-current pt-2">
            <span className="hero-scroll-dot h-2 w-[3px] rounded-full bg-current" />
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em]">Scroll to explore</span>
        </motion.a>
      </div>

      {/* stack marquee */}
      <motion.div
        {...fadeUp(accentStart + 0.8)}
        className="hero-marquee mt-16 overflow-hidden border-y border-stone-900/10 py-5 dark:border-white/10 sm:mt-20"
      >
        <p className="sr-only">Tech stack: {STACK.join(", ")}</p>
        <div aria-hidden className="hero-marquee__inner">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {STACK.map((tech) => (
                <li key={tech} className="flex items-center whitespace-nowrap text-lg font-medium text-stone-500 dark:text-stone-400 sm:text-xl">
                  <span className="px-6">{tech}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600/60 dark:bg-blue-400/60" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </motion.div>

      {layer}
    </section>
  );
}

export default LandingPage;
