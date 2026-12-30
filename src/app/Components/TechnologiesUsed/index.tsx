"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { FaDocker, FaJava, FaLock, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import {
  SiAmazonaws,
  SiApachekafka,
  SiExpress,
  SiFirebase,
  SiFlask,
  SiGithubactions,
  SiGrafana,
  SiGraphql,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiOpenai,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiRedis,
  SiRedux,
  SiSocketdotio,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiDigitalocean,
  SiPm2,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import { Boxes, Brain, Database, Image as ImageIcon, Network, ScanSearch, Workflow } from "lucide-react";
import { EASE_OUT, useCalmMotion } from "../ui/motion";

/*
 * English copy first. Localization will move these strings into the locale files.
 */
const COPY = {
  label: "Stack",
  heading: "Tools I reach for, grouped by the problem they solve.",
  intro: "Highlighted ones are what I use day to day in production. The rest I have shipped with and can pick up quickly.",
  core: "Daily drivers",
  more: "Also shipped with",
};

type Tech = { name: string; icon?: ReactNode };
type Category = { id: string; name: string; summary: string; core: Tech[]; more: Tech[] };

const ic = "h-5 w-5";

const CATEGORIES: Category[] = [
  {
    id: "ai",
    name: "AI & ML",
    summary: "Applied AI: LLM features, retrieval, vision and fraud models inside real products.",
    core: [
      { name: "LLM integration", icon: <SiOpenai /> },
      { name: "RAG pipelines", icon: <Workflow className={ic} /> },
      { name: "Vector search", icon: <ScanSearch className={ic} /> },
      { name: "Embeddings", icon: <Network className={ic} /> },
      { name: "Fine-tuning", icon: <Brain className={ic} /> },
      { name: "Computer vision", icon: <ImageIcon className={ic} /> },
    ],
    more: [
      { name: "LangChain" },
      { name: "AWS Bedrock", icon: <SiAmazonaws /> },
      { name: "Pinecone" },
      { name: "FAISS" },
      { name: "CLIP" },
      { name: "ResNet-18" },
      { name: "Mistral AI" },
      { name: "Fraud detection" },
      { name: "Image similarity" },
      { name: "Text-to-image search" },
      { name: "Model fallback" },
      { name: "Data scraping & cleaning" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    summary: "APIs, data models and messaging that stay fast under load.",
    core: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "NestJS", icon: <SiNestjs /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "Prisma", icon: <SiPrisma /> },
      { name: "Kafka", icon: <SiApachekafka /> },
      { name: "WebSockets", icon: <SiSocketdotio /> },
    ],
    more: [
      { name: "Express", icon: <SiExpress /> },
      { name: "Flask", icon: <SiFlask /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Redis", icon: <SiRedis /> },
      { name: "GraphQL", icon: <SiGraphql /> },
      { name: "TypeORM" },
      { name: "RBAC", icon: <FaLock /> },
      { name: "OAuth2 / JWT" },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    summary: "AWS Certified Solutions Architect. Deploying, scaling and watching systems once they are live.",
    core: [
      { name: "AWS", icon: <SiAmazonaws /> },
      { name: "Docker", icon: <FaDocker /> },
      { name: "GitHub Actions", icon: <SiGithubactions /> },
      { name: "Nginx", icon: <SiNginx /> },
      { name: "Grafana + Loki", icon: <SiGrafana /> },
      { name: "PM2", icon: <SiPm2 /> },
    ],
    more: [
      { name: "ECS · EC2 · Lambda" },
      { name: "S3 · CloudFront" },
      { name: "RDS · IAM" },
      { name: "Docker Compose" },
      { name: "Azure", icon: <VscAzure /> },
      { name: "DigitalOcean", icon: <SiDigitalocean /> },
      { name: "Railway" },
      { name: "Sumo Logic" },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    summary: "Interfaces that load fast and stay maintainable.",
    core: [
      { name: "React", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "React Native", icon: <TbBrandReactNative /> },
      { name: "Redux Toolkit", icon: <SiRedux /> },
    ],
    more: [
      { name: "Framer Motion" },
      { name: "GSAP" },
      { name: "Gatsby" },
      { name: "Material UI" },
      { name: "shadcn/ui" },
      { name: "Chakra UI" },
      { name: "NativeWind" },
    ],
  },
  {
    id: "languages",
    name: "Languages",
    summary: "What the code above is actually written in.",
    core: [
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "Python", icon: <FaPython /> },
      { name: "SQL", icon: <Database className={ic} /> },
    ],
    more: [{ name: "Java", icon: <FaJava /> }],
  },
  {
    id: "tooling",
    name: "Tooling",
    summary: "Everything around the code: testing, docs and integrations.",
    core: [
      { name: "Postman", icon: <SiPostman /> },
      { name: "Swagger", icon: <SiSwagger /> },
      { name: "Git", icon: <Network className={ic} /> },
      { name: "Google Maps API", icon: <Boxes className={ic} /> },
    ],
    more: [{ name: "Bitbucket" }, { name: "Google Analytics" }, { name: "Firebase Analytics" }, { name: "Stripe" }],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

const TechUsed = (_props: { language?: Record<string, string> }) => {
  const calm = useCalmMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const cat = CATEGORIES[active];

  // On large screens the explorer is pinned and scrolling steps through the tabs.
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollDriven, setScrollDriven] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setScrollDriven(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  // While a tab click is smooth-scrolling, ignore the tabs it passes on the way.
  const lockUntil = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!scrollDriven || performance.now() < lockUntil.current) return;
    const i = Math.min(CATEGORIES.length - 1, Math.max(0, Math.floor(v * CATEGORIES.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const select = (i: number, focus = true) => {
    const n = (i + CATEGORIES.length) % CATEGORIES.length;
    setActive(n);
    if (focus) tabRefs.current[n]?.focus();
    // keep the scroll position in sync, so the next scroll continues from the chosen tab
    const track = trackRef.current;
    if (scrollDriven && track) {
      const top = track.getBoundingClientRect().top + window.scrollY;
      const travel = track.offsetHeight - window.innerHeight;
      lockUntil.current = performance.now() + (calm ? 0 : 900);
      window.scrollTo({ top: top + travel * ((n + 0.5) / CATEGORIES.length), behavior: calm ? "auto" : "smooth" });
    }
  };

  // WAI-ARIA tabs: arrows move between tabs, Home/End jump to the ends.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => select(active + 1),
      ArrowRight: () => select(active + 1),
      ArrowUp: () => select(active - 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(CATEGORIES.length - 1),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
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

  const panel = {
    hidden: {},
    show: { transition: { staggerChildren: calm ? 0 : 0.035 } },
    exit: { opacity: 0, transition: { duration: calm ? 0 : 0.15 } },
  };
  const tile = calm
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 14, scale: 0.97 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE_OUT } },
      };

  return (
    <section
      id="technologies"
      dir="ltr"
      lang="en"
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
        {/* header */}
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
              className="mt-5 max-w-[20ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
            >
              {COPY.heading}
            </motion.h2>
          </div>
          <motion.p {...reveal(0.16)} className="max-w-md leading-relaxed text-stone-600 dark:text-stone-400 sm:text-lg">
            {COPY.intro}
          </motion.p>
        </div>

        {/* explorer: pinned while the tall track scrolls past (desktop) */}
        <div ref={trackRef} className="mt-14 lg:h-[340vh]">
        <motion.div
          {...reveal(0.2)}
          className="grid lg:sticky lg:top-[max(7rem,calc(50vh-15rem))] overflow-hidden rounded-[1.75rem] border border-stone-900/10 bg-[#efedeb]/70 dark:border-white/10 dark:bg-[#222427]/70 lg:grid-cols-[19rem_minmax(0,1fr)]"
        >
          {/* tabs: vertical list on desktop, horizontal scroller on mobile */}
          <div
            role="tablist"
            aria-label="Technology categories"
            aria-orientation="vertical"
            className="flex gap-1 overflow-x-auto border-b border-stone-900/10 p-2 [scrollbar-width:none] dark:border-white/10 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-3 [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map((c, i) => {
              const selected = i === active;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`${uid}-tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i, false)}
                  onKeyDown={onKeyDown}
                  className={`relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 lg:py-4 ${
                    selected ? "text-stone-900 dark:text-white" : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${uid}-pill`}
                      className="absolute inset-0 rounded-xl bg-white shadow-sm ring-1 ring-stone-900/5 dark:bg-white/[0.07] dark:ring-white/10"
                      transition={calm ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span
                    className={`relative font-mono text-xs tabular-nums ${selected ? "text-blue-600 dark:text-blue-400" : ""}`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="relative whitespace-nowrap font-medium">{c.name}</span>
                  <span className="relative ml-auto hidden font-mono text-xs tabular-nums text-stone-400 dark:text-stone-500 lg:inline">
                    {c.core.length + c.more.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${cat.id}`}
            className="relative min-h-[26rem] p-6 sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={cat.id} variants={panel} initial="hidden" animate="show" exit="exit">
                <motion.div variants={tile} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{cat.name}</h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400">{cat.summary}</p>
                </motion.div>

                <motion.p
                  variants={tile}
                  className="mt-8 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400"
                >
                  {COPY.core}
                </motion.p>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
                  {cat.core.map((t) => (
                    <motion.li
                      key={t.name}
                      variants={tile}
                      className="group flex flex-col justify-between gap-6 rounded-2xl border border-stone-900/10 bg-white/70 p-4 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-[0_12px_30px_-15px_rgba(37,99,235,0.45)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-blue-400/40 motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden
                        className="text-2xl text-stone-500 transition-colors duration-300 group-hover:text-blue-600 dark:text-stone-400 dark:group-hover:text-blue-400"
                      >
                        {t.icon ?? <Brain className={ic} />}
                      </span>
                      <span className="text-sm font-medium leading-tight">{t.name}</span>
                    </motion.li>
                  ))}
                </ul>

                {cat.more.length > 0 && (
                  <>
                    <motion.p
                      variants={tile}
                      className="mt-10 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400"
                    >
                      {COPY.more}
                    </motion.p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cat.more.map((t) => (
                        <motion.li
                          key={t.name}
                          variants={tile}
                          className="inline-flex items-center gap-1.5 rounded-full border border-stone-900/10 px-3 py-1.5 text-sm text-stone-600 dark:border-white/10 dark:text-stone-400"
                        >
                          {t.icon && (
                            <span aria-hidden className="text-base">
                              {t.icon}
                            </span>
                          )}
                          {t.name}
                        </motion.li>
                      ))}
                    </ul>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechUsed;
