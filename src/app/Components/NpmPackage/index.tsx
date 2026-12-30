"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FiGithub } from "react-icons/fi";
import { SiNpm } from "react-icons/si";
import { useParticleBurst } from "../ui/ParticleBurst";
import { EASE_OUT, useCalmMotion } from "../ui/motion";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  label: "Open source",
  heading: "create-baf-app",
  intro:
    "A production-ready Express and TypeScript backend in one command. The structure, auth and integrations I kept rebuilding for every project, packaged so nobody has to start from an empty folder.",
  npm: "View on npm",
  github: "Source on GitHub",
  included: "What you get",
  copy: "Copy command",
  copied: "Copied",
};

const COMMAND = "npx create-baf-app my-app";

const OUTPUT = [
  { mark: "✔", text: "Express 5 + TypeScript, async error handling" },
  { mark: "✔", text: "Prisma 7 with PostgreSQL" },
  { mark: "✔", text: "Auth: JWT, OTP and OAuth" },
  { mark: "✔", text: "Socket.IO, Stripe and Cloudinary wired in" },
  { mark: "✔", text: "Dockerfile and compose setup" },
];

const DONE = "cd my-app && npm run dev";

const FEATURES = [
  { name: "Express 5", desc: "Async error handling built in" },
  { name: "TypeScript", desc: "Typed end to end" },
  { name: "Prisma 7", desc: "PostgreSQL schema and migrations" },
  { name: "Auth", desc: "JWT, OTP and OAuth flows" },
  { name: "Socket.IO", desc: "Real-time events" },
  { name: "Stripe", desc: "Payments ready to configure" },
  { name: "Cloudinary", desc: "Image uploads" },
  { name: "Docker", desc: "Container and compose files" },
];

const META = [
  { k: "version", v: "1.0.1" },
  { k: "license", v: "MIT" },
];

/** Types the command, then prints the scaffold output. Every line is reserved up front, so nothing shifts. */
function Terminal({ calm }: { calm: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [typed, setTyped] = useState(calm ? COMMAND.length : 0);
  const [shown, setShown] = useState(calm ? OUTPUT.length + 1 : 0);
  const { burstFromEvent, layer } = useParticleBurst({ disabled: calm });
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (calm) {
      // motion was switched off (or the device was flagged slow) mid-way: show the final state
      setTyped(COMMAND.length);
      setShown(OUTPUT.length + 1);
      return;
    }
    if (!inView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 350;
    for (let i = 1; i <= COMMAND.length; i++) {
      t += 38 + (COMMAND[i - 1] === " " ? 60 : 0);
      timers.push(setTimeout(() => setTyped(i), t));
    }
    t += 450;
    for (let i = 1; i <= OUTPUT.length + 1; i++) {
      t += i === OUTPUT.length + 1 ? 420 : 260;
      timers.push(setTimeout(() => setShown(i), t));
    }
    return () => timers.forEach(clearTimeout);
  }, [calm, inView]);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      burstFromEvent(e, { count: 10, spread: 55 });
      setCopied(true);
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the command stays selectable in the terminal.
    }
  };

  const typing = typed < COMMAND.length;

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111316] text-stone-300 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-2 font-mono text-xs text-stone-500">zsh · ~/projects</span>
        <button
          type="button"
          onClick={copy}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs text-stone-400 outline-none transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <span className="relative grid h-3.5 w-3.5 place-items-center" aria-hidden>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={copied ? "ok" : "copy"}
                initial={calm ? false : { opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                className="col-start-1 row-start-1"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              </motion.span>
            </AnimatePresence>
          </span>
          <span aria-live="polite">{copied ? COPY.copied : COPY.copy}</span>
        </button>
      </div>

      <div className="space-y-1.5 overflow-x-auto px-5 py-5 font-mono text-[13px] leading-6 sm:text-sm">
        <p className="whitespace-nowrap">
          <span className="text-emerald-400">❯</span>{" "}
          <span className="text-stone-100" aria-label={COMMAND}>
            <span aria-hidden>{COMMAND.slice(0, typed)}</span>
          </span>
          {(typing || shown === 0) && (
            <span aria-hidden className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-stone-300 motion-reduce:animate-none" />
          )}
        </p>
        {OUTPUT.map((line, i) => (
          <p
            key={line.text}
            aria-hidden={shown <= i}
            className={`whitespace-nowrap transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              shown > i ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
            }`}
          >
            <span className="text-emerald-400">{line.mark}</span> <span className="text-stone-400">{line.text}</span>
          </p>
        ))}
        <p
          aria-hidden={shown <= OUTPUT.length}
          className={`whitespace-nowrap pt-2 transition-opacity duration-500 ${shown > OUTPUT.length ? "opacity-100" : "opacity-0"}`}
        >
          <span className="text-blue-400">Done.</span> <span className="text-stone-500">Next:</span>{" "}
          <span className="text-stone-100">{DONE}</span>
        </p>
      </div>
      {layer}
    </div>
  );
}

export default function NpmPackage(_props: { language?: Record<string, string> }) {
  const calm = useCalmMotion();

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

  const linkBase =
    "group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[0.95rem] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500";

  return (
    <section
      id="npm-package"
      dir="ltr"
      lang="en"
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-24 lg:px-12 2xl:px-16">
        <div>
          <motion.p
            {...reveal()}
            className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400"
          >
            {COPY.label}
          </motion.p>
          <motion.h2
            {...reveal(0.08)}
            className="mt-5 font-mono text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em]"
          >
            {COPY.heading}
          </motion.h2>
          <motion.p {...reveal(0.16)} className="mt-5 max-w-xl leading-relaxed text-stone-600 dark:text-stone-400 sm:text-lg">
            {COPY.intro}
          </motion.p>

          <motion.dl {...reveal(0.22)} className="mt-6 flex gap-6 font-mono text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
            {META.map((m) => (
              <div key={m.k} className="flex gap-2">
                <dt>{m.k}</dt>
                <dd className="text-stone-900 dark:text-stone-100">{m.v}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div {...reveal(0.28)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="https://www.npmjs.com/package/create-baf-app"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBase} bg-stone-900 text-stone-50 hover:bg-blue-600 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-blue-400`}
            >
              <SiNpm aria-hidden className="text-lg" />
              {COPY.npm}
              <ArrowUpRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="https://github.com/baf-03/create-baf-app"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBase} border border-stone-900/15 hover:border-stone-900/30 hover:bg-stone-900/[0.04] dark:border-white/15 dark:hover:border-white/30 dark:hover:bg-white/[0.05]`}
            >
              <FiGithub aria-hidden />
              {COPY.github}
            </a>
          </motion.div>
        </div>

        <motion.div {...reveal(0.12)} className="min-w-0">
          <Terminal calm={calm} />
        </motion.div>

        {/* included features span both columns */}
        <div className="lg:col-span-2">
          <motion.p
            {...reveal()}
            className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400"
          >
            {COPY.included}
          </motion.p>
          <ul className="mt-5 grid grid-cols-1 border-t border-stone-900/10 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <motion.li
                key={f.name}
                {...reveal((i % 4) * 0.06)}
                className="group border-b border-stone-900/10 py-5 dark:border-white/10 sm:pr-6"
              >
                <p className="font-semibold transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {f.name}
                </p>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{f.desc}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
