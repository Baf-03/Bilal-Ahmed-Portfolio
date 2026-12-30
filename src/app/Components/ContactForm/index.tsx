"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { useParticleBurst } from "../ui/ParticleBurst";
import { EASE_OUT, useCalmMotion } from "../ui/motion";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  label: "Contact",
  heading: "Let's build something that holds up.",
  intro: "A short message about what you are working on is enough. I reply within a day.",
  name: "Your name",
  email: "Email",
  message: "What are you building?",
  messagePlaceholder: "A few lines about the product, the problem and the timeline.",
  send: "Send message",
  sending: "Sending",
  sent: "Message sent",
  sentNote: "Thanks. I will get back to you within a day.",
  failed: "That did not go through. Please try again, or email me directly.",
  required: "Required",
  invalidEmail: "Enter a valid email address",
  tooShort: "A little more detail, please (at least 10 characters)",
  elsewhere: "Elsewhere",
};

const EMAIL = "bilalahmedfarooqi03@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
const LIMITS = { name: 80, email: 120, message: 2000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CHANNELS = [
  { label: "WhatsApp", value: "Chat directly", href: "https://wa.link/zlze49", Icon: FaWhatsapp },
  { label: "LinkedIn", value: "bilal-ahmed", href: "https://www.linkedin.com/in/bilal-ahmed-a94229241/", Icon: FiLinkedin },
  { label: "GitHub", value: "Baf-03", href: "https://github.com/Baf-03", Icon: FiGithub },
];

type Fields = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

function validate(f: Fields): Partial<Record<keyof Fields, string>> {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = COPY.required;
  if (!f.email.trim()) e.email = COPY.required;
  else if (!EMAIL_RE.test(f.email.trim())) e.email = COPY.invalidEmail;
  if (!f.message.trim()) e.message = COPY.required;
  else if (f.message.trim().length < 10) e.message = COPY.tooShort;
  return e;
}

const ContactForm = (_props: { language?: Record<string, string> }) => {
  const calm = useCalmMotion();
  const uid = useId();
  const { burstFromEvent, burst, layer } = useParticleBurst({ disabled: calm });
  const submitRef = useRef<HTMLButtonElement>(null);
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      clearTimeout(resetTimer.current);
      abortRef.current?.abort();
    },
    [],
  );

  const errors = validate(fields);
  const show = (k: keyof Fields) => (touched[k] ? errors[k] : undefined);
  const busy = status === "sending";

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value.slice(0, LIMITS[k]) }));
    if (status === "error") setStatus("idle");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) {
      const first = (["name", "email", "message"] as const).find((k) => errors[k]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    // Honeypot: real people never fill the hidden field.
    const honey = (e.currentTarget.elements.namedItem("_honey") as HTMLInputElement | null)?.value;
    if (honey) return;

    setStatus("sending");
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          _subject: `Portfolio enquiry from ${fields.name.trim()}`,
          _template: "table",
          _captcha: "false",
        }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && String(data.success) === "false")) throw new Error("send failed");

      setStatus("sent");
      setFields({ name: "", email: "", message: "" });
      setTouched({});
      const r = submitRef.current?.getBoundingClientRect();
      if (r) burst(r.left + r.width / 2, r.top + r.height / 2, { count: 22, spread: 140 });
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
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

  const fieldCls = (err?: string) =>
    `peer block w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:ring-0 dark:text-stone-100 dark:placeholder:text-stone-500 ${
      err
        ? "border-red-500 focus:border-red-500"
        : "border-stone-900/20 focus:border-blue-600 dark:border-white/20 dark:focus:border-blue-400"
    }`;
  const labelCls = "font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400";

  // A plain render function, not a component: a component defined here would remount the input on every keystroke.
  const renderField = ({ k, label, type = "text", auto }: { k: "name" | "email"; label: string; type?: string; auto: string }) => {
    const err = show(k);
    return (
      <div>
        <label htmlFor={`${uid}-${k}`} className={labelCls}>
          {label}
        </label>
        <input
          id={`${uid}-${k}`}
          name={k}
          type={type}
          autoComplete={auto}
          value={fields[k]}
          onChange={set(k)}
          onBlur={() => setTouched((t) => ({ ...t, [k]: true }))}
          maxLength={LIMITS[k]}
          disabled={busy}
          aria-invalid={Boolean(err)}
          aria-describedby={err ? `${uid}-${k}-err` : undefined}
          className={fieldCls(err)}
        />
        <p id={`${uid}-${k}-err`} className="mt-2 min-h-[1.25rem] text-sm text-red-600 dark:text-red-400">
          {err}
        </p>
      </div>
    );
  };

  return (
    <section
      id="contact"
      dir="ltr"
      lang="en"
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24 lg:px-12 2xl:px-16">
        {/* left: pitch + direct channels */}
        <div>
          <motion.p {...reveal()} className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            {COPY.label}
          </motion.p>
          <motion.h2
            {...reveal(0.08)}
            className="mt-5 max-w-[14ch] text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.03em]"
          >
            {COPY.heading}
          </motion.h2>
          <motion.p {...reveal(0.16)} className="mt-5 max-w-md leading-relaxed text-stone-600 dark:text-stone-400 sm:text-lg">
            {COPY.intro}
          </motion.p>

          <motion.a
            {...reveal(0.22)}
            href={`mailto:${EMAIL}`}
            className="group mt-10 inline-flex max-w-full items-center gap-2 text-lg font-medium outline-none focus-visible:text-blue-600 sm:text-xl"
          >
            <span className="hero-link min-w-0 truncate pb-0.5">{EMAIL}</span>
            <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>

          <motion.div {...reveal(0.28)} className="mt-12">
            <p className={labelCls}>{COPY.elsewhere}</p>
            <ul className="mt-3 border-b border-stone-900/10 dark:border-white/10">
              {CHANNELS.map(({ label, value, href, Icon }) => (
                <li key={label} className="border-t border-stone-900/10 dark:border-white/10">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => burstFromEvent(e, { count: 8, spread: 50 })}
                    className="group flex items-center gap-4 py-4 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                  >
                    <Icon aria-hidden className="h-5 w-5 text-stone-500 transition-colors group-hover:text-blue-600 dark:text-stone-400 dark:group-hover:text-blue-400" />
                    <span className="font-medium">{label}</span>
                    <span className="ml-auto text-sm text-stone-500 dark:text-stone-400">{value}</span>
                    <ArrowUpRight aria-hidden className="h-4 w-4 text-stone-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* right: form */}
        <motion.form
          {...reveal(0.12)}
          onSubmit={onSubmit}
          noValidate
          className="relative rounded-[1.75rem] border border-stone-900/10 bg-[#efedeb]/70 p-7 dark:border-white/10 dark:bg-[#222427]/70 sm:p-10"
        >
          <div className="grid gap-x-8 sm:grid-cols-2">
            {renderField({ k: "name", label: COPY.name, auto: "name" })}
            {renderField({ k: "email", label: COPY.email, type: "email", auto: "email" })}
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <label htmlFor={`${uid}-message`} className={labelCls}>
                {COPY.message}
              </label>
              <span className="font-mono text-[0.7rem] tabular-nums text-stone-400 dark:text-stone-500" aria-hidden>
                {fields.message.length} / {LIMITS.message}
              </span>
            </div>
            <textarea
              id={`${uid}-message`}
              name="message"
              rows={5}
              value={fields.message}
              onChange={set("message")}
              onBlur={() => setTouched((t) => ({ ...t, message: true }))}
              maxLength={LIMITS.message}
              disabled={busy}
              placeholder={COPY.messagePlaceholder}
              aria-invalid={Boolean(show("message"))}
              aria-describedby={show("message") ? `${uid}-message-err` : undefined}
              className={`${fieldCls(show("message"))} resize-none`}
            />
            <p id={`${uid}-message-err`} className="mt-2 min-h-[1.25rem] text-sm text-red-600 dark:text-red-400">
              {show("message")}
            </p>
          </div>

          {/* honeypot, hidden from people and assistive tech */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <motion.button
              ref={submitRef}
              type="submit"
              disabled={busy}
              whileTap={calm || busy ? undefined : { scale: 0.97 }}
              className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-[0.95rem] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#efedeb] disabled:cursor-wait dark:focus-visible:ring-offset-[#222427] ${
                status === "sent"
                  ? "bg-emerald-600 text-white"
                  : "bg-stone-900 text-stone-50 hover:bg-blue-600 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-blue-400"
              }`}
            >
              <span className="relative grid place-items-center" aria-hidden>
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={status}
                    initial={calm ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="col-start-1 row-start-1 inline-flex items-center gap-2"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> {COPY.sending}
                      </>
                    ) : status === "sent" ? (
                      <>
                        <Check className="h-4 w-4" /> {COPY.sent}
                      </>
                    ) : (
                      <>
                        {COPY.send}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="sr-only">{status === "sending" ? COPY.sending : status === "sent" ? COPY.sent : COPY.send}</span>
            </motion.button>

            <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm">
              {status === "sent" && <span className="text-emerald-700 dark:text-emerald-400">{COPY.sentNote}</span>}
              {status === "error" && <span className="text-red-600 dark:text-red-400">{COPY.failed}</span>}
            </p>
          </div>
        </motion.form>
      </div>
      {layer}
    </section>
  );
};

export default ContactForm;
