"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { EASE_OUT, useCalmMotion } from "./ui/motion";
import { formatDate, useSiteCopy } from "@/app/i18n";

type Post = { id: number; title: string; excerpt: string; category: string; date: string; iso: string; image: string };

const POSTS: Post[] = [
  {
    id: 4,
    title: "Claude Opus 4.6 vs OpenAI 5.2: The Ultimate AI Showdown",
    excerpt: "A fact-based comparison of the latest flagship models from Anthropic and OpenAI: where each one wins, and what that means when you build on them.",
    category: "Artificial Intelligence",
    date: "Feb 20, 2026",
    iso: "2026-02-20",
    image: "/blogs/blog4.png",
  },
  {
    id: 1,
    title: "Harnessing AI for Enhanced User Experience",
    excerpt: "How AI is changing user interfaces, personalisation and the way people interact with software.",
    category: "Artificial Intelligence",
    date: "Jan 15, 2025",
    iso: "2025-01-15",
    image: "/blogs/blog1.png",
  },
  {
    id: 3,
    title: "Revolutionizing the Web with the MERN Stack",
    excerpt: "Why MongoDB, Express, React and Node.js still make a fast path to dynamic, scalable web apps.",
    category: "MERN Stack",
    date: "Dec 10, 2024",
    iso: "2024-12-10",
    image: "/blogs/blog3.png",
  },
  {
    id: 2,
    title: "Deep Learning: From Theory to Practice",
    excerpt: "The principles behind deep learning and how to implement them effectively.",
    category: "Deep Learning",
    date: "Jul 30, 2024",
    iso: "2024-07-30",
    image: "/blogs/blog2.png",
  },
];

export default function Blogs({ language = {} }: { language?: Record<string, string> }) {
  const calm = useCalmMotion();
  const { t, locale } = useSiteCopy();
  const COPY = t.blog;
  // titles, excerpts and categories are already translated in the locale JSON used by /blogs/[id]
  const posts = POSTS.map((p) => ({
    ...p,
    title: language[`blog_${p.id}_title`] || p.title,
    excerpt: language[`blog_${p.id}_excerpt`] || p.excerpt,
    category: language[`blog_${p.id}_category`] || p.category,
    date: formatDate(p.iso, locale),
  }));
  const [featured, ...rest] = posts;

  // Floating preview that follows the cursor over the list (mouse only).
  const listRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 });
  const onMove = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    // keep the 288px preview (+ offset) inside the list
    mx.set(Math.min(e.clientX - r.left, r.width - 330));
    my.set(e.clientY - r.top);
  };
  const preview = hovered !== null && !calm ? rest[hovered] : null;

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

  const mono = "font-mono text-[0.7rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400";

  return (
    <section
      id="blogs"
      className="relative w-full scroll-mt-24 py-14 text-stone-900 dark:text-stone-100 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
        <motion.p {...reveal()} className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
          {COPY.label}
        </motion.p>
        <motion.h2
          {...reveal(0.08)}
          className="mt-5 max-w-[20ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
        >
          {COPY.heading}
        </motion.h2>

        {/* featured post */}
        <motion.article {...reveal(0.12)} className="mt-14">
          <Link
            href={`/blogs/${featured.id}`}
            className="group grid overflow-hidden rounded-[1.75rem] border border-stone-900/10 bg-[#efedeb]/70 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/10 dark:bg-[#222427]/70 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[22rem]">
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </div>
            <div className="flex flex-col p-7 sm:p-10">
              <p className={`${mono} flex flex-wrap gap-x-3 gap-y-1`}>
                <span className="text-blue-600 dark:text-blue-400">{COPY.latest}</span>
                <span>{featured.category}</span>
                <time dateTime={featured.iso}>{featured.date}</time>
              </p>
              <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{featured.title}</h3>
              <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">{featured.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.95rem] font-medium">
                <span className="hero-link pb-0.5">{COPY.read}</span>
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100"
                />
              </span>
            </div>
          </Link>
        </motion.article>

        {/* other posts */}
        <ul
          ref={listRef}
          onPointerMove={onMove}
          onPointerLeave={() => setHovered(null)}
          className="relative mt-10 border-b border-stone-900/10 dark:border-white/10"
        >
          {rest.map((p, i) => (
            <motion.li key={p.id} {...reveal(0.1 + i * 0.06)} className="border-t border-stone-900/10 dark:border-white/10">
              <Link
                href={`/blogs/${p.id}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
                onFocus={() => setHovered(null)}
                className="group grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-x-5 py-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:grid-cols-[7.5rem_minmax(0,1fr)_12rem_auto] sm:py-8"
              >
                {/* thumbnail on touch screens, date on larger ones */}
                <span className="relative aspect-square w-full overflow-hidden rounded-lg sm:hidden">
                  <Image src={p.image} alt="" fill sizes="72px" className="object-cover" />
                </span>
                <time dateTime={p.iso} className="hidden font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400 sm:block">
                  {p.date}
                </time>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold leading-snug tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 sm:text-xl motion-reduce:transition-none">
                    {p.title}
                  </span>
                  <time dateTime={p.iso} className="mt-1 block font-mono text-xs text-stone-500 dark:text-stone-400 sm:hidden">
                    {p.date}
                  </time>
                </span>
                <span className={`${mono} hidden sm:block`}>{p.category}</span>
                <ArrowUpRight
                  aria-hidden
                  className="h-5 w-5 text-stone-400 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 rtl:-scale-x-100"
                />
              </Link>
            </motion.li>
          ))}

          <AnimatePresence>
            {preview && (
              <motion.div
                key="preview"
                aria-hidden
                style={{ x, y }}
                className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              >
                <div className="relative -translate-y-1/2 translate-x-8 overflow-hidden rounded-xl shadow-2xl ring-1 ring-black/10">
                  <div className="relative h-44 w-72">
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={preview.id}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                      >
                        <Image src={preview.image} alt="" fill sizes="288px" className="object-cover" />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
