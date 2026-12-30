"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { EASE_OUT, useCalmMotion } from "./ui/motion";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  label: "Education & certification",
  heading: "A computer science degree, an AWS certification, and the courses that filled the gaps.",
  degreeLabel: "Degree",
  certLabel: "Certification",
  viewCert: "View certificate",
  verify: "Verify on AWS",
  credentialsLabel: "Courses & credentials",
  communityLabel: "Community",
  gpa: "GPA",
  view: "View",
};

const DEGREE = {
  school: "University of Karachi",
  title: "BS Computer Science",
  period: "2021 – 2025",
  gpa: "3.58",
  notes: [
    "Focus on software engineering and systems",
    "Prime Minister's Youth Laptop award for academic performance",
  ],
  logo: "/ubitt.png",
};

const CERTIFICATION = {
  title: "AWS Certified Solutions Architect – Associate",
  issuer: "Amazon Web Services",
  issued: "Dec 29, 2026",
  issuedIso: "2026-12-29",
  expires: "Dec 29, 2029",
  expiresIso: "2029-12-29",
  code: "4e4637e97af14f9e955e7ad2b23fd458",
  badge: "/certs/aws-saa-badge.png",
  pdf: "/certs/aws-solutions-architect-associate.pdf",
  verify: "https://aws.amazon.com/verification",
};

const CREDENTIALS = [
  {
    name: "Advanced React.js",
    issuer: "Meta · Coursera",
    year: "2023",
    logo: "/meta.png",
  },
  {
    name: "Front-End Web Development with JavaScript & React.js",
    issuer: "DevTown · Microsoft",
    year: "2023",
    logo: "/devTown.png",
    href: "https://drive.google.com/file/d/1gvm6cPC0ZZK7N1D2DCceHjl9NEDniGd-/view?usp=sharing",
  },
  {
    name: "Web & Mobile App Development",
    issuer: "Saylani Mass IT Training",
    year: "2023",
    logo: "/smit.png",
    href: "https://drive.google.com/file/d/1hHZvRgVk6GTWD-34-tFVG67BVMOWiIZD/view?usp=sharing",
  },
  {
    name: "JavaScript ★★★★★ · Problem Solving ★★★",
    issuer: "HackerRank",
    year: "2022 – now",
    logo: "/hackerRank.png",
    href: "https://www.hackerrank.com/profile/bilalahmedfaroo1",
  },
];

const COMMUNITY = {
  name: "Google Developer Groups, University of Karachi",
  role: "Technical team member",
  period: "2024 – 2025",
  stats: [
    { value: "10+", label: "workshops and tech events organised" },
    { value: "50+", label: "students trained hands-on" },
  ],
};

const Education = (_props: { language?: Record<string, string> }) => {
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

  const mono = "font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400";

  return (
    <section
      id="education"
      dir="ltr"
      lang="en"
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
        <motion.p {...reveal()} className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
          {COPY.label}
        </motion.p>
        <motion.h2
          {...reveal(0.08)}
          className="mt-5 max-w-[24ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
        >
          {COPY.heading}
        </motion.h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          {/* degree */}
          <motion.article
            {...reveal(0.1)}
            className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-900/10 bg-[#efedeb]/70 p-7 dark:border-white/10 dark:bg-[#222427]/70 sm:p-10"
          >
            <p className={mono}>{COPY.degreeLabel}</p>
            <div className="mt-6 flex items-center gap-4">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-stone-900/10 dark:ring-white/10">
                <Image src={DEGREE.logo} alt="" fill sizes="48px" className="object-contain p-1.5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{DEGREE.title}</h3>
                <p className="text-stone-600 dark:text-stone-400">
                  {DEGREE.school} · {DEGREE.period}
                </p>
              </div>
            </div>

            <div className="mt-10 flex items-end gap-3">
              <span className="text-[clamp(3.5rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                {DEGREE.gpa}
              </span>
              <span className="pb-2 font-mono text-xs uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                {COPY.gpa} / 4.00
              </span>
            </div>
            {/* GPA bar fills to its share of 4.00 */}
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-stone-900/10 dark:bg-white/10">
              <motion.div
                className="h-full origin-left rounded-full bg-blue-600 dark:bg-blue-400"
                style={{ width: `${(Number(DEGREE.gpa) / 4) * 100}%` }}
                initial={calm ? { opacity: 0 } : { scaleX: 0 }}
                whileInView={calm ? { opacity: 1 } : { scaleX: 1 }}
                viewport={viewport}
                transition={calm ? { duration: 0.3 } : { duration: 1.4, delay: 0.3, ease: EASE_OUT }}
              />
            </div>

            <ul className="mt-auto space-y-2 pt-10 text-stone-600 dark:text-stone-400">
              {DEGREE.notes.map((n) => (
                <li key={n} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                  {n}
                </li>
              ))}
            </ul>
          </motion.article>

          <div className="min-w-0">
            {/* professional certification */}
            <motion.p {...reveal(0.1)} className={mono}>
              {COPY.certLabel}
            </motion.p>
            <motion.article
              {...reveal(0.12)}
              className="group relative mt-4 overflow-hidden rounded-[1.5rem] border border-stone-900/10 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03] sm:p-7"
            >
              {/* soft AWS-orange glow that wakes up on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ff9900]/15 opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
              />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                <motion.span
                  className="relative h-24 w-24 shrink-0"
                  initial={calm ? { opacity: 0 } : { opacity: 0, scale: 0.6, rotate: -12 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={viewport}
                  transition={calm ? { duration: 0.3 } : { type: "spring", stiffness: 220, damping: 16, delay: 0.25 }}
                >
                  <Image
                    src={CERTIFICATION.badge}
                    alt={`${CERTIFICATION.title} badge`}
                    fill
                    sizes="96px"
                    className="object-contain drop-shadow-[0_10px_20px_rgba(35,47,62,0.25)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:rotate-[-4deg] motion-reduce:transition-none"
                  />
                </motion.span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{CERTIFICATION.title}</h3>
                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                    {CERTIFICATION.issuer} · Issued <time dateTime={CERTIFICATION.issuedIso}>{CERTIFICATION.issued}</time> · Valid until{" "}
                    <time dateTime={CERTIFICATION.expiresIso}>{CERTIFICATION.expires}</time>
                  </p>
                  <p className="mt-3 break-all font-mono text-[0.7rem] text-stone-500 dark:text-stone-400">
                    <span className="uppercase tracking-[0.16em]">Validation code</span>{" "}
                    <span className="select-all text-stone-700 dark:text-stone-300">{CERTIFICATION.code}</span>
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={CERTIFICATION.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex min-h-10 items-center gap-1.5 rounded-full bg-stone-900 px-4 text-sm font-medium text-stone-50 outline-none transition-colors hover:bg-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-blue-400"
                    >
                      {COPY.viewCert}
                      <ArrowUpRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>
                    <a
                      href={CERTIFICATION.verify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-stone-900/15 px-4 text-sm font-medium outline-none transition-colors hover:border-stone-900/30 hover:bg-stone-900/[0.04] focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/15 dark:hover:border-white/30 dark:hover:bg-white/[0.05]"
                    >
                      {COPY.verify}
                      <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* credentials */}
            <div className="mt-12" />

            <motion.p {...reveal(0.12)} className={mono}>
              {COPY.credentialsLabel}
            </motion.p>
            <ul className="mt-4 border-b border-stone-900/10 dark:border-white/10">
              {CREDENTIALS.map((c, i) => {
                const body = (
                  <>
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-stone-900/10 grayscale transition-[filter] duration-500 group-hover:grayscale-0 dark:ring-white/10">
                      <Image src={c.logo} alt="" fill sizes="36px" className="object-contain p-1" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none">
                        {c.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-stone-600 dark:text-stone-400">{c.issuer}</span>
                    </span>
                    <span className="flex items-center gap-3 justify-self-end font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
                      <span className="whitespace-nowrap">{c.year}</span>
                      {c.href ? (
                        <ArrowUpRight
                          aria-hidden
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                        />
                      ) : (
                        <span aria-hidden className="w-4" />
                      )}
                    </span>
                  </>
                );
                const row =
                  "group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-4 py-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500";
                return (
                  <motion.li key={c.name} {...reveal(0.14 + i * 0.06)} className="border-t border-stone-900/10 dark:border-white/10">
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className={row} aria-label={`${COPY.view}: ${c.name}, ${c.issuer}`}>
                        {body}
                      </a>
                    ) : (
                      <div className={row}>{body}</div>
                    )}
                  </motion.li>
                );
              })}
            </ul>

            {/* community */}
            <motion.div {...reveal(0.2)} className="mt-12">
              <p className={mono}>{COPY.communityLabel}</p>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-semibold">{COMMUNITY.name}</h3>
                <span className="font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400">{COMMUNITY.period}</span>
              </div>
              <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-400">{COMMUNITY.role}</p>
              <dl className="mt-6 grid grid-cols-2 gap-6">
                {COMMUNITY.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-3xl font-semibold tracking-tight tabular-nums">{s.value}</dd>
                    <dd aria-hidden className="mt-1 text-sm leading-snug text-stone-600 dark:text-stone-400">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
