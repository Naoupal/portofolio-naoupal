import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { ABOUT, CREATIVE_STACK, PROFILE, TECH_STACK } from '../data/profile';
import { socialLinks } from './chrome';
import {
  CountUp,
  EASE,
  Img,
  Magnetic,
  Marquee,
  QuoteMark,
  Reveal,
  SectionHeading,
  Sparkle,
  SplitText,
  useScrollTo,
} from './ui';

/* ------------------------------------------------------------------ */
/* Typing caret                                                        */
/* ------------------------------------------------------------------ */
function useTypewriter(words: string[], start: boolean) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!start) return;
    const word = words[i % words.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && text === '') {
      setDeleting(false);
      setI((n) => n + 1);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 40 : 85,
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, start]);

  return text;
}

/** Teks melingkar (seperti nama di banner) */
function CircleText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden>
      <defs>
        <path id="circlePath" d="M150,150 m-128,0 a128,128 0 1,1 256,0 a128,128 0 1,1 -256,0" />
      </defs>
      <text className="font-display" fontSize="19" fontWeight="600" letterSpacing="7" fill="#1b44d0">
        <textPath href="#circlePath">{text}</textPath>
      </text>
    </svg>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const role = useTypewriter(PROFILE.roles, ready);
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yPhoto = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 15 });
  const sy = useSpring(my, { stiffness: 60, damping: 15 });
  const sx2 = useTransform(sx, (v) => v * -1.6);
  const sy2 = useTransform(sy, (v) => v * -1.6);

  const show = (d: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease: EASE, delay: d },
  });

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        mx.set((e.clientX / window.innerWidth - 0.5) * 24);
        my.set((e.clientY / window.innerHeight - 0.5) * 24);
      }}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* background */}
      <div className="halftone halftone-fade pointer-events-none absolute inset-0" />
      <motion.div style={{ x: sx2, y: sy2 }} className="pointer-events-none absolute inset-0">
        <Sparkle className="float-y absolute top-24 left-[4%] h-40 w-40 md:h-56 md:w-56" />
        <Sparkle className="float-y absolute right-[6%] bottom-16 h-32 w-32 [animation-delay:-3s] md:h-44 md:w-44" />
        <Sparkle className="absolute top-[18%] right-[38%] hidden h-20 w-20 opacity-70 lg:block" />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 md:px-10 lg:grid-cols-[1.15fr_1fr]">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.div {...show(0.1)} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-royal-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-ink/70 backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-royal-600" /> {PROFILE.location}
            </span>
            {PROFILE.available && (
              <span className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-3 py-1.5 text-xs font-semibold text-royal-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-royal-600 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-royal-600" />
                </span>
                Available for work!
              </span>
            )}
          </motion.div>

          <motion.div {...show(0.2)} className="relative">
            <QuoteMark className="absolute top-0 -left-14 hidden h-10 w-12 md:block" />
            <h1 className="font-display text-[13vw] leading-[0.95] font-semibold tracking-tight text-ink sm:text-7xl lg:text-8xl">
              Hi, I'm <span className="text-royal-600">{PROFILE.shortName}.</span>
            </h1>
          </motion.div>

          <motion.p
            {...show(0.3)}
            className="mt-4 font-display text-2xl font-medium text-ink/80 md:text-4xl"
            aria-live="polite"
          >
            <span className="relative">
              <span className="relative z-10">{role}</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-sun-300/70" />
            </span>
            <span className="caret ml-1 text-royal-600">█</span>
          </motion.p>

          <motion.p {...show(0.4)} className="mt-6 max-w-xl text-base leading-relaxed text-ink/65 md:text-lg">
            {PROFILE.tagline}
          </motion.p>

          <motion.div {...show(0.5)} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-royal-600 py-3.5 pr-3.5 pl-6 font-medium text-white shadow-[0_12px_30px_-10px_rgba(27,68,208,0.7)] transition-colors hover:bg-royal-700"
              >
                Resume
                <span className="grid h-8 w-8 place-items-center rounded-full bg-sun-400 text-royal-700 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollTo('#projects')}
                className="rounded-full border-2 border-royal-600 px-6 py-3 font-medium text-royal-600 transition-colors hover:bg-royal-600 hover:text-white"
              >
                See projects
              </button>
            </Magnetic>
          </motion.div>

          <motion.ul {...show(0.6)} className="mt-9 flex items-center gap-2">
            {socialLinks()
              .filter((s) => s.label !== 'Resume')
              .map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-royal-200 bg-white text-royal-600 transition-all hover:-translate-y-1 hover:border-sun-400 hover:bg-sun-400 hover:text-royal-800"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
          </motion.ul>
        </motion.div>

        {/* Foto */}
        <motion.div style={{ y: yPhoto }} className="relative mx-auto w-full max-w-[460px]">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={ready ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
            style={{ x: sx, y: sy }}
            className="relative aspect-square"
          >
            <CircleText
              text={`${PROFILE.name.toUpperCase()} ✦ ${PROFILE.roles[0].toUpperCase()} ✦ `}
              className="spin-slow absolute -inset-[6%] h-[112%] w-[112%]"
            />
            <div className="absolute inset-[10%] rounded-full bg-sun-400 shadow-[0_30px_80px_-20px_rgba(253,184,19,0.8)]" />
            <div className="halftone absolute inset-[10%] rounded-full opacity-40" />
            {/*
              FOTO HERO → PROFILE.heroImage di src/data/profile.ts
              - heroCutout: false → foto biasa dipotong lingkaran (sekarang: public/images/hero.jpg)
              - heroCutout: true  → PNG transparan yang "keluar" dari lingkaran kuning
            */}
            {PROFILE.heroCutout ? (
              <div className="absolute inset-x-[10%] bottom-[10%] top-[-6%] overflow-hidden rounded-b-full">
                <Img
                  src={PROFILE.heroImage}
                  alt={`Portrait of ${PROFILE.name}`}
                  className="h-full w-full"
                  fit="contain"
                  imgClassName="object-bottom"
                  placeholderTone="white"
                />
              </div>
            ) : (
              <div className="group absolute inset-[15%] overflow-hidden rounded-full border-[6px] border-white shadow-[0_20px_50px_-15px_rgba(27,68,208,0.5)]">
                <Img
                  src={PROFILE.heroImage}
                  alt={`Portrait of ${PROFILE.name}`}
                  className="h-full w-full"
                  imgClassName="object-top transition-transform duration-700 group-hover:scale-110"
                  placeholderTone="white"
                />
              </div>
            )}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1, duration: 0.8, ease: EASE }}
              className="absolute right-0 bottom-[14%] rounded-2xl border border-royal-100 bg-white/90 px-4 py-3 shadow-xl backdrop-blur"
            >
              <p className="font-mono text-[10px] tracking-widest text-ink/50 uppercase">GitHub</p>
              <p className="font-display text-sm font-semibold text-royal-600">{PROFILE.handle}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.15, duration: 0.8, ease: EASE }}
              className="absolute top-[12%] left-0 rounded-2xl bg-royal-600 px-4 py-3 text-white shadow-xl"
            >
              <p className="font-display text-xl font-bold">95.72%</p>
              <p className="text-[11px] text-white/75">Best model accuracy</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.3 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-ink/50 uppercase"
      >
        Scroll down
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown className="h-4 w-4 text-royal-600" />
        </motion.span>
      </motion.button>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading index="01" label="About" eyebrow="Who I am" title="Data, models, and a designer's eye." />

        <div ref={ref} className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div style={{ rotate, y }} className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2rem] bg-sun-400" />
            {/* FOTO ABOUT → public/images/about.jpg (portrait 4:5) */}
            <Img
              src={PROFILE.aboutImage}
              alt={PROFILE.name}
              className="relative aspect-[4/5] rounded-[2rem] border-4 border-white shadow-2xl"
            />
            <Sparkle className="float-y absolute -top-10 -right-10 h-28 w-28" />
          </motion.div>

          <div>
            <h3 className="font-display text-2xl leading-snug font-medium text-ink md:text-4xl">
              <SplitText text={ABOUT.heading[0]} />{' '}
              <SplitText text={ABOUT.heading[1]} wordClassName="text-royal-600" delay={0.2} />
            </h3>
            {ABOUT.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <p className="mt-6 text-base leading-relaxed text-ink/70 md:text-lg">{p}</p>
              </Reveal>
            ))}

            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {ABOUT.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08}>
                  <div
                    data-cursor="hover"
                    className="group rounded-2xl border border-royal-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-royal-600 hover:bg-royal-600"
                  >
                    <CountUp
                      value={s.value}
                      decimals={s.decimals}
                      suffix={s.suffix}
                      className="font-display text-3xl font-bold text-royal-600 transition-colors group-hover:text-sun-400 md:text-4xl"
                    />
                    <p className="mt-1 text-xs text-ink/60 transition-colors group-hover:text-white/80">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tech stack marquee */}
      <div className="mt-24 space-y-4 md:mt-32">
        <div className="-rotate-2 bg-royal-600 py-4 shadow-xl">
          <Marquee
            items={TECH_STACK}
            speed={40}
            renderItem={(t) => (
              <span className="mx-6 inline-flex items-center gap-6 font-display text-2xl font-medium text-white md:text-4xl">
                {t} <span className="text-sun-400">✦</span>
              </span>
            )}
          />
        </div>
        <div className="rotate-1 bg-sun-400 py-3">
          <Marquee
            items={CREATIVE_STACK}
            direction="right"
            speed={45}
            renderItem={(t) => (
              <span className="mx-5 inline-flex items-center gap-5 font-display text-lg font-medium text-royal-800 md:text-2xl">
                {t} <span className="text-royal-600">✦</span>
              </span>
            )}
          />
        </div>
      </div>
    </section>
  );
}
