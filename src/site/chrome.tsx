import { useContext, useEffect, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Instagram, Mail, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EASE, LenisContext, Sparkle, useScrollTo } from './ui';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Archive', href: '#archive' },
  { label: 'Contact', href: '#contact' },
];

export function socialLinks() {
  const s = [
    { label: 'Resume', href: PROFILE.resumeUrl, Icon: FileText },
    { label: 'GitHub', href: PROFILE.socials.github, Icon: Github },
    { label: 'LinkedIn', href: PROFILE.socials.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: PROFILE.socials.instagram, Icon: Instagram },
    { label: 'Email', href: `mailto:${PROFILE.email}`, Icon: Mail },
  ];
  return s.filter((x) => x.href);
}

/* ------------------------------------------------------------------ */
/* Preloader: hitung 0 → 100 lalu panel biru naik                     */
/* ------------------------------------------------------------------ */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    });
    return () => controls.stop();
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-royal-600 p-6 text-white md:p-10"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="halftone-light pointer-events-none absolute inset-0 opacity-60" />
      <Sparkle className="float-y absolute -top-10 right-10 h-56 w-56 opacity-70" color="#ffffff" />
      <div className="relative flex items-center justify-between font-mono text-xs tracking-[0.25em] uppercase">
        <span>{PROFILE.brand} / Portfolio</span>
        <span className="hidden sm:inline">{PROFILE.location}</span>
      </div>
      <div className="relative">
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-display text-5xl font-semibold tracking-tight md:text-8xl"
          >
            Naufal <span className="text-sun-400">Atmaja</span>
          </motion.p>
        </div>
        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-sun-400" style={{ width: `${count}%` }} />
        </div>
      </div>
      <div className="relative flex items-end justify-between">
        <span className="font-mono text-xs tracking-[0.25em] uppercase text-white/70">
          Loading data pipeline…
        </span>
        <span className="font-display text-6xl font-bold tabular-nums md:text-9xl">
          {count}
          <span className="text-sun-400">%</span>
        </span>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll progress                                                     */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-royal-600 via-royal-400 to-sun-400"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Custom cursor (desktop only)                                        */
/* ------------------------------------------------------------------ */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setEnabled(mq.matches);
    if (!mq.matches) return;
    document.documentElement.classList.add('cursor-none-fine');
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest('a, button, [data-cursor="hover"]'));
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', d);
    window.addEventListener('pointerup', u);
    return () => {
      document.documentElement.classList.remove('cursor-none-fine');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', d);
      window.removeEventListener('pointerup', u);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-[200] -ml-1 -mt-1 h-2 w-2 rounded-full bg-royal-600"
      />
      <motion.div
        style={{ x: rx, y: ry }}
        animate={{ scale: down ? 0.7 : hovering ? 1.9 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`pointer-events-none fixed top-0 left-0 z-[199] -ml-4 -mt-4 h-8 w-8 rounded-full border-2 transition-colors ${hovering ? 'border-sun-500 bg-sun-400/25' : 'border-royal-500/60'}`}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar + full-screen menu                                           */
/* ------------------------------------------------------------------ */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollTo = useScrollTo();
  const lenis = useContext(LenisContext);
  const { scrollY } = useScroll();

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > prev && v > 400 && !open);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollTo(href), open ? 450 : 0);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8"
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-6 ${
            scrolled || open
              ? 'border border-royal-100 bg-white/80 shadow-[0_8px_30px_-12px_rgba(27,68,208,0.25)] backdrop-blur-xl'
              : 'border border-transparent'
          }`}
        >
          <button onClick={() => go('#home')} className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sun-400 font-display text-sm font-bold text-royal-700 transition-transform duration-500 group-hover:rotate-[360deg]">
              NA
            </span>
            <span className="text-left leading-tight">
              <span className="block font-display text-sm font-semibold text-ink">{PROFILE.brand}</span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-ink/50 uppercase">
                Portfolio
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.slice(1, 6).map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="group relative px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:text-royal-600"
              >
                {l.label}
                <span className="absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-sun-400 transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="group flex items-center gap-3 rounded-full bg-royal-600 py-2 pr-2 pl-4 text-sm font-medium text-white transition-colors hover:bg-royal-700"
          >
            <span className="relative h-5 overflow-hidden">
              <motion.span animate={{ y: open ? '-100%' : '0%' }} transition={{ ease: EASE }} className="block">
                <span className="block h-5">Menu</span>
                <span className="block h-5">Close</span>
              </motion.span>
            </span>
            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-sun-400">
              <motion.span
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }}
                className="absolute h-0.5 w-3.5 rounded bg-royal-700"
              />
              <motion.span
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }}
                className="absolute h-0.5 w-3.5 rounded bg-royal-700"
              />
            </span>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 overflow-x-hidden overflow-y-auto bg-royal-600 text-white"
            data-lenis-prevent
          >
            <div className="halftone-light pointer-events-none absolute inset-0" />
            <Sparkle className="spin-slow absolute -right-20 -bottom-20 h-96 w-96 opacity-40" color="#fdb813" />
            <div className="relative mx-auto grid min-h-full max-w-7xl gap-12 px-6 pt-32 pb-12 md:grid-cols-[1.6fr_1fr] md:px-10">
              <ul className="space-y-1">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <motion.button
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                      onClick={() => go(l.href)}
                      className="group flex items-baseline gap-4 py-1 text-left"
                    >
                      <span className="font-mono text-sm text-sun-300">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-5xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-3 group-hover:text-sun-400 md:text-7xl">
                        {l.label}
                      </span>
                    </motion.button>
                  </li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col justify-end gap-8"
              >
                <div>
                  <p className="mb-4 font-mono text-xs tracking-[0.25em] text-white/60 uppercase">Socials</p>
                  <ul className="space-y-2">
                    {socialLinks().map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noreferrer"
                          className="group flex items-center gap-3 text-xl font-medium hover:text-sun-400"
                        >
                          <Icon className="h-5 w-5" /> {label}
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 font-mono text-xs tracking-[0.25em] text-white/60 uppercase">Say hello</p>
                  <a href={`mailto:${PROFILE.email}`} className="text-lg break-all underline decoration-sun-400 underline-offset-4">
                    {PROFILE.email}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
