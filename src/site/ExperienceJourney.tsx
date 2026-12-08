import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight, Award, BadgeCheck, Flag, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCES } from '../data/profile';
import { EASE, Img, Reveal, SectionHeading, Sparkle, durationLabel, formatYm, pad2 } from './ui';

/* ------------------------------------------------------------------ */
/* Experience slider                                                   */
/* ------------------------------------------------------------------ */
export function Experience() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const total = EXPERIENCES.length;
  const exp = EXPERIENCES[index];
  const sectionRef = useRef<HTMLElement>(null);

  const go = (next: number) => {
    const n = (next + total) % total;
    setState([n, n > index || (index === total - 1 && n === 0) ? 1 : -1]);
  };

  // autoplay saat tidak di-hover
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), 7000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-royal-600 py-24 text-white md:py-36"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1);
        if (e.key === 'ArrowLeft') go(index - 1);
      }}
    >
      <div className="halftone-light pointer-events-none absolute inset-0" />
      <Sparkle className="spin-slow pointer-events-none absolute -top-24 -right-24 h-96 w-96 opacity-30" color="#fdb813" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          index="02"
          label="Experiences"
          eyebrow="Career archive"
          title="Roles, teams, and the work behind them."
          dark
          action={
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-white/70">
                <span className="text-2xl font-semibold text-sun-400">{pad2(index + 1)}</span> / {pad2(total)}
              </span>
              <button
                onClick={() => go(index - 1)}
                aria-label="Previous experience"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/30 transition-colors hover:border-sun-400 hover:bg-sun-400 hover:text-royal-800"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => go(index + 1)}
                aria-label="Next experience"
                className="grid h-12 w-12 place-items-center rounded-full bg-sun-400 text-royal-800 transition-transform hover:scale-110"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          }
        />

        <div
          className="grid gap-8 lg:grid-cols-[320px_1fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* daftar */}
          <ul className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {EXPERIENCES.map((e, i) => (
              <li key={i} className="shrink-0">
                <button
                  onClick={() => go(i)}
                  className={`relative w-full overflow-hidden rounded-2xl px-5 py-4 text-left transition-colors ${
                    i === index ? 'bg-white text-ink' : 'bg-white/5 text-white/80 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`font-mono text-xs ${i === index ? 'text-royal-600' : 'text-sun-300'}`}>{pad2(i + 1)}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{e.role}</span>
                      <span className={`block truncate text-xs ${i === index ? 'text-ink/55' : 'text-white/50'}`}>{e.company}</span>
                    </span>
                  </span>
                  {i === index && !paused && (
                    <motion.span
                      key={`bar-${index}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 7, ease: 'linear' }}
                      className="absolute inset-x-0 bottom-0 h-1 origin-left bg-sun-400"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* kartu aktif */}
          <div className="relative min-h-[560px] md:min-h-[440px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.article
                key={index}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(index + 1);
                  else if (info.offset.x > 80) go(index - 1);
                }}
                className="grid cursor-grab gap-6 rounded-[2rem] bg-white p-5 text-ink shadow-2xl active:cursor-grabbing md:grid-cols-[1.1fr_1fr] md:p-7"
              >
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-sun-400 px-3 py-1 font-semibold text-royal-800">{exp.type}</span>
                    <span className="font-mono text-ink/60">
                      {formatYm(exp.start)} — {exp.end ? formatYm(exp.end) : 'Present'} · {durationLabel(exp.start, exp.end)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl leading-tight font-semibold md:text-3xl">{exp.role}</h3>
                  <p className="mt-1 font-medium text-royal-600">{exp.company}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-ink/50">
                    <MapPin className="h-3 w-3" /> {exp.location}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink/70">{exp.description}</p>

                  <p className="mt-6 mb-3 font-mono text-[11px] tracking-[0.2em] text-ink/45 uppercase">Highlights</p>
                  <ol className="space-y-2">
                    {exp.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25 + i * 0.07, ease: EASE }}
                        className="flex gap-3 text-sm text-ink/75"
                      >
                        <span className="font-mono text-xs text-royal-600">{pad2(i + 1)}</span>
                        {h}
                      </motion.li>
                    ))}
                  </ol>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.skills.map((s) => (
                      <span key={s} className="rounded-full border border-royal-100 bg-royal-50 px-3 py-1 text-xs text-royal-700">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                {/* FOTO PENGALAMAN → lihat field `image` di src/data/profile.ts */}
                <Img src={exp.image} alt={`${exp.role} at ${exp.company}`} className="min-h-[220px] rounded-3xl" />
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-6 text-center font-mono text-[11px] tracking-widest text-white/50 uppercase lg:text-right">
          ← drag / swipe · arrow keys →
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Journey: Education timeline + Achievements                          */
/* ------------------------------------------------------------------ */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section id="journey" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading index="03" label="Journey" eyebrow="Education & achievements" title="Where I learn, and what I've won." />

        <div className="grid gap-14 lg:grid-cols-2">
          {/* Education timeline */}
          <div ref={ref} className="relative pl-10">
            <div className="absolute top-2 bottom-2 left-[15px] w-0.5 bg-royal-100" />
            <motion.div style={{ scaleY: line }} className="absolute top-2 bottom-2 left-[15px] w-0.5 origin-top bg-royal-600" />
            {EDUCATION.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.1} className="relative mb-10 last:mb-0">
                <span className="absolute top-1 -left-10 grid h-8 w-8 place-items-center rounded-full bg-sun-400 text-royal-700 ring-4 ring-paper">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div className="group rounded-3xl border border-royal-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(27,68,208,0.35)]">
                  <div className="flex items-start gap-4">
                    {/* LOGO → public/images/logos/... (opsional) */}
                    <Img src={e.logo} alt={e.school} className="h-14 w-14 shrink-0 rounded-2xl border border-royal-100 bg-white p-1" fit="contain" placeholderTone="white" compact />
                    <div>
                      <p className="font-mono text-xs text-royal-600">{e.period}</p>
                      <h3 className="font-display text-xl font-semibold">{e.school}</h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-medium text-ink/80">{e.degree}</p>
                  <p className="text-sm text-ink/55">{e.focus}</p>
                  {e.score && (
                    <span className="mt-3 inline-block rounded-full bg-royal-600 px-3 py-1 text-xs font-semibold text-white">
                      {e.score}
                    </span>
                  )}
                  <ul className="mt-4 space-y-1.5">
                    {e.notes.map((n) => (
                      <li key={n} className="flex gap-2 text-sm text-ink/65">
                        <span className="text-sun-500">✦</span> {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <Reveal>
              <p className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.25em] text-ink/55 uppercase">
                <Award className="h-4 w-4 text-sun-500" /> Awards, competitions & programs
              </p>
            </Reveal>
            <ul className="space-y-4">
              {ACHIEVEMENTS.map((a, i) => {
                const award = a.kind === 'Award';
                const KindIcon = award ? Trophy : a.kind === 'Participant' ? Flag : BadgeCheck;
                return (
                  <Reveal as="li" key={a.title} delay={i * 0.08}>
                    <div
                      data-cursor="hover"
                      className={`group relative overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1 ${
                        award ? 'bg-sun-400 p-7 text-royal-900 shadow-[0_24px_50px_-24px_rgba(253,184,19,0.9)]' : 'border border-royal-100 bg-white p-5'
                      }`}
                    >
                      <span className="absolute inset-0 origin-bottom scale-y-0 bg-royal-600 transition-transform duration-500 ease-out group-hover:scale-y-100" />
                      {award && <Sparkle className="absolute -right-6 -bottom-8 h-32 w-32 opacity-60" />}
                      <div className="relative flex items-start gap-4 transition-colors duration-500 group-hover:text-white">
                        <span
                          className={`grid shrink-0 place-items-center rounded-2xl transition-colors duration-500 ${
                            award ? 'h-14 w-14 bg-royal-600 text-sun-400' : 'h-11 w-11 bg-royal-50 text-royal-600 group-hover:bg-white/15 group-hover:text-sun-400'
                          }`}
                        >
                          <KindIcon className={award ? 'h-7 w-7' : 'h-5 w-5'} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase ${
                                award ? 'bg-white/70 text-royal-700' : 'bg-sun-100 text-sun-600 group-hover:bg-white/15 group-hover:text-sun-300'
                              }`}
                            >
                              {a.kind === 'Award' ? 'Winner' : a.kind}
                            </span>
                            {a.date && <span className="font-mono text-xs opacity-60">{a.date}</span>}
                          </div>
                          <p className={`mt-2 font-display leading-snug font-semibold ${award ? 'text-xl md:text-2xl' : 'text-base md:text-lg'}`}>
                            {a.title}
                          </p>
                          <p className="mt-1 text-sm opacity-70">{a.issuer}</p>
                          {a.note && <p className="mt-2 text-sm font-medium opacity-80">{a.note}</p>}
                          {a.credential && <p className="mt-2 font-mono text-[11px] opacity-60">ID: {a.credential}</p>}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
