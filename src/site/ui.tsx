import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type Variants,
} from 'motion/react';
import type Lenis from 'lenis';
import { ImageIcon } from 'lucide-react';
import { getIllustration } from './Illustrations';

export const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Smooth scroll context                                               */
/* ------------------------------------------------------------------ */
export const LenisContext = createContext<Lenis | null>(null);

export function useScrollTo() {
  const lenis = useContext(LenisContext);
  return (target: string | number) => {
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
    else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };
}

/* ------------------------------------------------------------------ */
/* Image with a helpful placeholder when the file is not there yet     */
/* ------------------------------------------------------------------ */
export function Img({
  src,
  alt,
  className = '',
  imgClassName = '',
  placeholderTone = 'blue',
  fit = 'cover',
  compact = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  placeholderTone?: 'blue' | 'yellow' | 'white';
  fit?: 'cover' | 'contain';
  /** Placeholder kecil: hanya ikon (path tampil saat hover). */
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  const tone =
    placeholderTone === 'yellow'
      ? 'bg-sun-100 text-sun-600 border-sun-400'
      : placeholderTone === 'white'
        ? 'bg-white text-royal-600 border-royal-200'
        : 'bg-royal-50 text-royal-600 border-royal-300';

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {failed && getIllustration(src) ? (
        <div role="img" aria-label={alt} title={`Ilustrasi — ganti dengan foto di public${src}`} className="absolute inset-0">
          {getIllustration(src)}
        </div>
      ) : failed ? (
        <div
          role="img"
          aria-label={alt}
          title={`Taruh gambar di public${src}`}
          className={`halftone absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed text-center ${compact ? 'p-1' : 'p-4'} ${tone}`}
        >
          <ImageIcon className={compact ? 'h-5 w-5' : 'h-7 w-7'} aria-hidden />
          {!compact && (
            <span className="font-mono text-[11px] leading-snug break-all">
              Taruh foto di
              <br />
              <strong>public{src}</strong>
            </span>
          )}
        </div>
      ) : (
        <>
          {!loaded && <div className="absolute inset-0 animate-pulse bg-royal-100/60" />}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
          />
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className = '',
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'span' | 'p';
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Animates every word of a heading up from a mask. */
export function SplitText({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 0.9, ease: EASE } },
  };
  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      aria-label={text}
    >
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span variants={word} className={`inline-block ${wordClassName}`}>
            {w}
            {' '}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading: LABEL · eyebrow · title                            */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  index,
  label,
  eyebrow,
  title,
  dark = false,
  action,
}: {
  index: string;
  label: string;
  eyebrow: string;
  title: string;
  dark?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div>
        <Reveal>
          <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.25em] uppercase">
            <span className={dark ? 'text-sun-400' : 'text-royal-600'}>{index}</span>
            <span className={`h-px w-10 ${dark ? 'bg-white/30' : 'bg-royal-300'}`} />
            <span className={dark ? 'text-white/70' : 'text-ink/60'}>{label}</span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <p className={`mb-2 text-sm font-medium ${dark ? 'text-sun-300' : 'text-sun-600'}`}>
            ✦ {eyebrow}
          </p>
        </Reveal>
        <h2
          className={`max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl ${dark ? 'text-white' : 'text-ink'}`}
        >
          <SplitText text={title} />
        </h2>
      </div>
      {action && <Reveal delay={0.15}>{action}</Reveal>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Halftone 4-point sparkle (seperti bintang biru di banner)          */
/* ------------------------------------------------------------------ */
export function Sparkle({
  className = '',
  color = '#1b44d0',
  dot = 5,
}: {
  className?: string;
  color?: string;
  dot?: number;
}) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <pattern id={`p${id}`} width={dot} height={dot} patternUnits="userSpaceOnUse">
          <circle cx={dot / 2} cy={dot / 2} r={dot * 0.34} fill={color} />
        </pattern>
        <radialGradient id={`g${id}`}>
          <stop offset="0%" stopColor="#fff" />
          <stop offset="60%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.15" />
        </radialGradient>
        <mask id={`m${id}`}>
          <rect width="200" height="200" fill={`url(#g${id})`} />
        </mask>
      </defs>
      <path
        d="M100 0 C108 70 130 92 200 100 C130 108 108 130 100 200 C92 130 70 108 0 100 C70 92 92 70 100 0 Z"
        fill={`url(#p${id})`}
        mask={`url(#m${id})`}
      />
    </svg>
  );
}

/** Tanda kutip kuning seperti di banner. */
export function QuoteMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden>
      <path d="M8 0h22l-10 60H0z M48 0h22L60 60H40z" fill="#fdb813" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic hover wrapper                                              */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */
export function Marquee({
  items,
  direction = 'left',
  speed = 30,
  renderItem,
  className = '',
}: {
  items: string[];
  direction?: 'left' | 'right';
  speed?: number;
  renderItem: (item: string, i: number) => ReactNode;
  className?: string;
}) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee-pause relative flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max shrink-0 items-center ${direction === 'left' ? 'marquee-left' : 'marquee-right'}`}
        style={{ ['--marquee-speed' as string]: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="shrink-0" aria-hidden={i >= items.length}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Count-up number                                                     */
/* ------------------------------------------------------------------ */
export function CountUp({
  value,
  decimals = 0,
  suffix = '',
  className = '',
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = v.toFixed(decimals) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, suffix]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatYm(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function durationLabel(start: string, end: string | null) {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const total = Math.max(1, (ey - sy) * 12 + (em - sm) + 1);
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  const parts = [];
  if (yrs) parts.push(`${yrs} yr${yrs > 1 ? 's' : ''}`);
  if (mos) parts.push(`${mos} mo${mos > 1 ? 's' : ''}`);
  return parts.join(' ');
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
