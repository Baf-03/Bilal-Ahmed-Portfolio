"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { EASE_OUT, scrollToSection, useCalmMotion } from "../ui/motion";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  closing: "Have an idea worth building?",
  cta: "Start a conversation",
  navTitle: "Sections",
  socialTitle: "Elsewhere",
  newsTitle: "Occasional notes",
  newsText: "New articles on AI and backend engineering. No spam, unsubscribe any time.",
  emailLabel: "Email address",
  subscribe: "Subscribe",
  subscribed: "Subscribed",
  invalid: "Enter a valid email address",
  failed: "Could not subscribe right now. Please try again.",
  top: "Back to top",
  rights: "All rights reserved.",
  built: "Designed and built by Bilal, with Next.js.",
};

const EMAIL = "bilalahmedfarooqi03@gmail.com";
// Google Apps Script web app that stores subscribers. The form only renders when it is configured.
const NEWSLETTER_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const NAV = [
  { id: "about", label: "Home" },
  { id: "why-choose-me", label: "How I work" },
  { id: "technologies", label: "Stack" },
  { id: "work", label: "Selected work" },
  { id: "npm-package", label: "Open source" },
  { id: "education", label: "Education" },
  { id: "blogs", label: "Writing" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Baf-03", Icon: FiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bilal-ahmed-a94229241/", Icon: FiLinkedin },
  { label: "WhatsApp", href: "https://wa.link/zlze49", Icon: FaWhatsapp },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: FiMail },
];

type NewsStatus = "idle" | "sending" | "done" | "error";

function Newsletter() {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<NewsStatus>("idle");
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!EMAIL_RE.test(email.trim())) {
      setError(COPY.invalid);
      return;
    }
    setError("");
    setStatus("sending");
    try {
      // Apps Script does not send CORS headers, so the response is opaque: a network error is the only failure we can see.
      await fetch(NEWSLETTER_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ email: email.trim(), timestamp: new Date().toISOString(), source: "portfolio-website" }),
      });
      setStatus("done");
      setEmail("");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setError(COPY.failed);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">{COPY.newsTitle}</p>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-400">{COPY.newsText}</p>
      <div className="mt-5 flex items-center gap-2 border-b border-stone-900/20 focus-within:border-blue-600 dark:border-white/20 dark:focus-within:border-blue-400">
        <label htmlFor={`${uid}-email`} className="sr-only">
          {COPY.emailLabel}
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          autoComplete="email"
          value={email}
          maxLength={120}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          disabled={status === "sending"}
          placeholder="you@company.com"
          aria-invalid={Boolean(error)}
          aria-describedby={`${uid}-msg`}
          className="min-w-0 flex-1 border-0 bg-transparent px-0 py-3 text-stone-900 outline-none placeholder:text-stone-400 focus:ring-0 dark:text-stone-100 dark:placeholder:text-stone-500"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-medium outline-none transition-colors hover:text-blue-600 focus-visible:text-blue-600 disabled:cursor-wait dark:hover:text-blue-400"
        >
          {status === "sending" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : status === "done" ? (
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
          ) : null}
          {status === "done" ? COPY.subscribed : COPY.subscribe}
        </button>
      </div>
      <p id={`${uid}-msg`} role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] text-sm text-red-600 dark:text-red-400">
        {error}
      </p>
    </form>
  );
}

export default function Footer(_props: { language?: Record<string, string> }) {
  const calm = useCalmMotion();
  const year = new Date().getFullYear();

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (scrollToSection(id, calm)) e.preventDefault();
  };

  const viewport = { once: true, margin: "0px 0px -10% 0px" } as const;
  const words = COPY.closing.split(" ");

  const head = "font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400";

  return (
    <footer dir="ltr" lang="en" className="relative mt-10 w-full text-stone-900 dark:text-stone-100">
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
        {/* closing statement */}
        <div className="border-t border-stone-900/10 pt-16 dark:border-white/10 sm:pt-24">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="max-w-[16ch] text-[clamp(2.4rem,6.5vw,6rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
          >
            {words.map((w, i) => (
              <span key={i} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className="inline-block"
                  variants={
                    calm
                      ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
                      : { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.9, delay: i * 0.05, ease: EASE_OUT } } }
                  }
                >
                  {w}
                </motion.span>
                {i < words.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </motion.h2>
          <motion.a
            href="#contact"
            onClick={go("contact")}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 0.6, delay: calm ? 0 : 0.4 }}
            className="group mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-stone-900 px-7 text-[0.95rem] font-medium text-stone-50 outline-none transition-colors hover:bg-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-blue-400"
          >
            {COPY.cta}
            <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </div>

        {/* columns */}
        <div className="mt-20 grid gap-12 border-t border-stone-900/10 pt-12 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr]">
          <nav aria-label="Footer">
            <p className={head}>{COPY.navTitle}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`/#${n.id}`}
                    onClick={go(n.id)}
                    className="text-stone-700 outline-none transition-colors hover:text-blue-600 focus-visible:text-blue-600 dark:text-stone-300 dark:hover:text-blue-400"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={head}>{COPY.socialTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group inline-flex items-center gap-3 text-stone-700 outline-none transition-colors hover:text-blue-600 focus-visible:text-blue-600 dark:text-stone-300 dark:hover:text-blue-400"
                  >
                    <Icon aria-hidden className="h-4 w-4" />
                    {label}
                    <ArrowUpRight aria-hidden className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {NEWSLETTER_URL ? <Newsletter /> : <div className="hidden lg:block" />}
        </div>

        {/* bottom bar */}
        <div className="mt-14 flex flex-col-reverse gap-4 border-t border-stone-900/10 py-8 text-sm text-stone-500 dark:border-white/10 dark:text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Bilal Ahmed. {COPY.rights} <span className="hidden md:inline">{COPY.built}</span>
          </p>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
            }}
            className="group inline-flex items-center gap-2 self-start font-medium text-stone-700 outline-none transition-colors hover:text-blue-600 focus-visible:text-blue-600 dark:text-stone-300 dark:hover:text-blue-400 sm:self-auto"
          >
            {COPY.top}
            <span className="grid h-8 w-8 place-items-center rounded-full border border-stone-900/15 transition-transform duration-300 group-hover:-translate-y-0.5 dark:border-white/15">
              <ArrowUp aria-hidden className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
