"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { EASE_OUT, scrollToSection, useCalmMotion } from "./ui/motion";
import { useSiteCopy, type SiteCopy } from "@/app/i18n";

const LINKS = [
  { id: "why-choose-me", label: "How I work" },
  { id: "technologies", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "blogs", label: "Writing" },
  { id: "contact", label: "Contact" },
];

const LINK_KEY: Record<string, keyof SiteCopy["nav"]["links"]> = {
  "why-choose-me": "how",
  technologies: "stack",
  work: "work",
  blogs: "blogs",
  contact: "contact",
};

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "ar", label: "العربية" },
  { code: "ur", label: "اردو" },
  { code: "hi", label: "हिन्दी" },
  { code: "ja", label: "日本語" },
] as const;

type LangCode = (typeof LANGUAGES)[number]["code"];
const isLang = (v: string | null): v is LangCode => LANGUAGES.some((l) => l.code === v);

interface Props {
  s_dm: (value: boolean) => void;
  dm: boolean;
}

/** Hide on scroll down, show on scroll up; always shown near the top. */
function useHeaderVisibility(locked: boolean) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 80) setHidden(false);
      else if (Math.abs(y - last) > 6) setHidden(y > last);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return { hidden: hidden && !locked, scrolled };
}

/** Which home-page section is currently in the middle of the viewport. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let io: IntersectionObserver | undefined;
    // sections below the fold are client-rendered; wait a tick so they exist
    const timer = setTimeout(() => {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
        },
        { rootMargin: "-45% 0px -50% 0px" },
      );
      ["about", ...LINKS.map((l) => l.id)].forEach((id) => {
        const el = document.getElementById(id);
        if (el) io!.observe(el);
      });
    }, 600);
    return () => {
      clearTimeout(timer);
      io?.disconnect();
    };
  }, [enabled]);
  return enabled ? active : null;
}

const ResponsiveAppBar: React.FC<Props> = ({ dm, s_dm }) => {
  const calm = useCalmMotion();
  const COPY = useSiteCopy().t.nav;
  const pathname = usePathname();
  const onHome = pathname === "/";
  const uid = useId();

  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState<LangCode>(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("language") : null;
    return isLang(saved) ? saved : "en";
  });

  const { hidden, scrolled } = useHeaderVisibility(menuOpen || langOpen);
  const active = useActiveSection(onHome);
  const langRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // reading progress
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  // keep text direction in sync with the saved language
  useEffect(() => {
    document.documentElement.dir = lang === "ar" || lang === "ur" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  // close menus on Escape / outside click; lock page scroll while the mobile menu is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
      setLangOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (langOpen && langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menuOpen, langOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  // close the mobile menu when the viewport grows past the breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = () => {
    const next = !dm;
    s_dm(next);
    localStorage.setItem("darkmode", JSON.stringify(next));
  };

  const changeLanguage = (code: LangCode) => {
    setLangOpen(false);
    if (code === lang) return;
    localStorage.setItem("language", code);
    setLang(code);
    // translations are loaded per page on mount, so a reload applies the new language everywhere
    window.location.reload();
  };

  const goTo = useCallback(
    (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
      setMenuOpen(false);
      if (onHome && scrollToSection(id, calm)) e.preventDefault();
    },
    [onHome, calm],
  );

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  const iconBtn =
    "grid h-10 w-10 place-items-center rounded-full text-stone-700 outline-none transition-colors hover:bg-stone-900/5 focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-stone-300 dark:hover:bg-white/10";

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={calm ? { duration: 0 } : { duration: 0.35, ease: EASE_OUT }}
        className={`fixed inset-x-0 top-0 z-[1100] text-stone-900 transition-[background-color,border-color,backdrop-filter] duration-300 dark:text-stone-100 ${
          scrolled || menuOpen
            ? "border-b border-stone-900/10 bg-[#e7e5e4]/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#1c1e21]/80"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center gap-6 px-5 sm:h-[4.5rem] sm:px-8 lg:px-12 2xl:px-16">
          {/* brand: name only */}
          <NextLink
            href="/"
            onClick={(e) => {
              setMenuOpen(false);
              if (onHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
              }
            }}
            className="rounded-lg leading-tight outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span className="block text-[0.95rem] font-semibold tracking-tight">{COPY.name}</span>
            <span className="block text-xs text-stone-500 dark:text-stone-400">{COPY.role}</span>
          </NextLink>

          {/* desktop nav */}
          <nav aria-label="Primary" className="ms-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => {
                const isActive = active === l.id;
                return (
                  <li key={l.id}>
                    <a
                      href={href(l.id)}
                      onClick={goTo(l.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative block rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        isActive ? "text-stone-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`${uid}-nav-pill`}
                          className="absolute inset-0 rounded-full bg-stone-900/[0.06] dark:bg-white/[0.08]"
                          transition={calm ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                        />
                      )}
                      <span className="relative">{COPY.links[LINK_KEY[l.id]]}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* actions */}
          <div className="ms-auto flex items-center gap-1 lg:ms-2">
            <button type="button" onClick={toggleTheme} aria-label={COPY.theme} aria-pressed={dm} className={iconBtn}>
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={dm ? "moon" : "sun"}
                  initial={calm ? false : { opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  {dm ? <Moon className="h-[18px] w-[18px]" aria-hidden /> : <Sun className="h-[18px] w-[18px]" aria-hidden />}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* language */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-controls={`${uid}-lang`}
                aria-label={`${COPY.language}: ${LANGUAGES.find((l) => l.code === lang)?.label}`}
                className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-stone-700 outline-none transition-colors hover:bg-stone-900/5 focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-stone-300 dark:hover:bg-white/10"
              >
                <Globe className="h-4 w-4" aria-hidden />
                <span className="font-mono text-xs uppercase">{lang}</span>
                <ChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.ul
                    id={`${uid}-lang`}
                    role="listbox"
                    aria-label={COPY.language}
                    initial={calm ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={calm ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="absolute end-0 top-full mt-2 w-48 origin-top-right rtl:origin-top-left overflow-hidden rounded-2xl border border-stone-900/10 bg-[#f2f0ee] p-1.5 shadow-xl dark:border-white/10 dark:bg-[#26282b]"
                  >
                    {LANGUAGES.map((l) => (
                      <li key={l.code} role="option" aria-selected={l.code === lang}>
                        <button
                          type="button"
                          onClick={() => changeLanguage(l.code)}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-start text-sm outline-none transition-colors hover:bg-stone-900/5 focus-visible:bg-stone-900/5 dark:hover:bg-white/10 dark:focus-visible:bg-white/10"
                        >
                          <span lang={l.code}>{l.label}</span>
                          {l.code === lang ? (
                            <Check className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden />
                          ) : (
                            <span className="font-mono text-[10px] uppercase text-stone-400">{l.code}</span>
                          )}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <a
              href={href("contact")}
              onClick={goTo("contact")}
              className="group ms-2 hidden min-h-10 items-center gap-1.5 rounded-full bg-stone-900 px-5 text-sm font-medium text-stone-50 outline-none transition-colors hover:bg-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-blue-400 sm:inline-flex"
            >
              {COPY.cta}
              <ArrowUpRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls={`${uid}-menu`}
              aria-label={menuOpen ? COPY.close : COPY.menu}
              className={`${iconBtn} lg:hidden`}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>

        {/* reading progress */}
        <motion.div aria-hidden className="absolute inset-x-0 bottom-[-1px] h-px origin-left rtl:origin-right bg-blue-600 dark:bg-blue-400" style={{ scaleX: progress }} />
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={`${uid}-menu`}
            role="dialog"
            aria-modal="true"
            aria-label={COPY.sections}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: calm ? 0 : 0.25 }}
            className="fixed inset-0 z-[1090] overflow-y-auto bg-[#e7e5e4] px-5 pb-10 pt-24 text-stone-900 dark:bg-[#1c1e21] dark:text-stone-100 sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: calm ? 0 : 0.05, delayChildren: calm ? 0 : 0.05 } } }}
                className="border-b border-stone-900/10 dark:border-white/10"
              >
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.id}
                    variants={
                      calm
                        ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                        : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } } }
                    }
                    className="border-t border-stone-900/10 dark:border-white/10"
                  >
                    <a
                      href={href(l.id)}
                      onClick={goTo(l.id)}
                      className="flex items-baseline gap-4 py-5 outline-none focus-visible:text-blue-600"
                    >
                      <span className="font-mono text-xs tabular-nums text-stone-400">{String(i + 1).padStart(2, "0")}</span>
                      <span className={`text-3xl font-semibold tracking-tight ${active === l.id ? "text-blue-600 dark:text-blue-400" : ""}`}>
                        {COPY.links[LINK_KEY[l.id]]}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: calm ? 0 : 0.3, duration: 0.4 }}
              className="mt-10"
            >
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">{COPY.language}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => changeLanguage(l.code)}
                    aria-pressed={l.code === lang}
                    className={`rounded-full border px-4 py-2 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      l.code === lang
                        ? "border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-50 dark:bg-stone-50 dark:text-stone-900"
                        : "border-stone-900/15 dark:border-white/15"
                    }`}
                  >
                    <span lang={l.code}>{l.label}</span>
                  </button>
                ))}
              </div>

              <a
                href={href("contact")}
                onClick={goTo("contact")}
                className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-stone-900 px-7 text-[0.95rem] font-medium text-stone-50 dark:bg-stone-50 dark:text-stone-900"
              >
                {COPY.cta}
                <ArrowUpRight aria-hidden className="h-4 w-4 rtl:-scale-x-100" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ResponsiveAppBar;
