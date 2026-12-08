import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github, GitFork, Star, ExternalLink, Lock, RefreshCw } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  HIDDEN_REPOS,
  REPO_CATEGORY,
  type RepoCategory,
} from '../data/profile';
import { REPO_BILINGUAL_NOTES } from '../data/portfolioData';
import type { GitHubRepo } from '../types/portfolio';
import { EASE, Img, Reveal, SectionHeading, pad2 } from './ui';

/* ------------------------------------------------------------------ */
/* Tilt image gallery                                                  */
/* ------------------------------------------------------------------ */
function Gallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const glareX = useTransform(ry, [-8, 8], ['0%', '100%']);

  useEffect(() => setI(0), [images]);
  useEffect(() => {
    if (images.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [images]);

  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        rx.set(((e.clientY - r.top) / r.height - 0.5) * -16);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-royal-50 shadow-[0_30px_70px_-30px_rgba(27,68,208,0.55)]"
    >
      <AnimatePresence mode="popLayout">
        <motion.div
          key={images[i]}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute inset-0"
        >
          {/* FOTO PROYEK → lihat field `images` di src/data/profile.ts */}
          <Img src={images[i]} alt={`${title} screenshot ${i + 1}`} className="h-full w-full" />
        </motion.div>
      </AnimatePresence>
      <motion.div
        style={{ left: glareX }}
        className="pointer-events-none absolute -top-1/2 h-[200%] w-1/3 -translate-x-1/2 rotate-12 bg-white/20 blur-2xl"
      />
      <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
        <span className="rounded-full bg-ink/70 px-3 py-1 font-mono text-xs text-white backdrop-blur">
          {pad2(i + 1)} / {pad2(images.length)}
        </span>
        {images.length > 1 && (
          <div className="flex gap-1.5">
            {images.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Show image ${k + 1}`}
                className={`h-2 rounded-full transition-all ${k === i ? 'w-6 bg-sun-400' : 'w-2 bg-white/70'}`}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Featured projects                                                   */
/* ------------------------------------------------------------------ */
export function Projects() {
  const [index, setIndex] = useState(0);
  const total = FEATURED_PROJECTS.length;
  const p = FEATURED_PROJECTS[index];
  const next = FEATURED_PROJECTS[(index + 1) % total];

  return (
    <section id="projects" className="relative overflow-hidden bg-white py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          index="04"
          label="Projects"
          eyebrow="Portfolio showcase"
          title="Selected projects."
          action={
            <div className="flex gap-2">
              {FEATURED_PROJECTS.map((fp, i) => (
                <button
                  key={fp.id}
                  onClick={() => setIndex(i)}
                  className={`h-11 min-w-11 rounded-full px-3 font-mono text-sm transition-all ${
                    i === index ? 'bg-royal-600 text-white' : 'border border-royal-200 text-ink/60 hover:border-royal-600 hover:text-royal-600'
                  }`}
                >
                  {pad2(i + 1)}
                </button>
              ))}
            </div>
          }
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16"
          >
            <Gallery images={p.images} title={p.title} />

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-sun-400 px-3 py-1 font-semibold text-royal-800">{p.badge}</span>
                <span className="font-mono text-ink/55">{p.role} · {p.date}</span>
              </div>
              <h3 className="mt-4 font-display text-3xl leading-tight font-semibold md:text-5xl">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-ink/70">{p.description}</p>

              <div className="mt-6 flex items-end gap-3 border-y border-royal-100 py-5">
                <span className="font-display text-5xl font-bold text-royal-600">{p.metric.value}</span>
                <span className="pb-2 text-sm text-ink/55">{p.metric.label}</span>
              </div>

              <ol className="mt-6 space-y-2.5">
                {p.highlights.map((h, i) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.07, ease: EASE }}
                    className="flex gap-3 text-sm text-ink/75"
                  >
                    <span className="font-mono text-xs text-royal-600">{pad2(i + 1)}</span>
                    {h}
                  </motion.li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full border border-royal-100 bg-royal-50 px-3 py-1 text-xs text-royal-700">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={p.liveUrl ?? p.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-semibold text-royal-600"
                >
                  {p.isPrivate && <Lock className="h-4 w-4" />}
                  <span className="relative">
                    {p.isPrivate ? 'Private repo · view organization' : 'View project'}
                    <span className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left bg-sun-400 transition-transform duration-300 group-hover:scale-x-0" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
                <button
                  onClick={() => setIndex((index + 1) % total)}
                  className="group flex items-center gap-4 rounded-full border border-royal-100 py-2 pr-2 pl-5 text-left transition-colors hover:border-royal-600"
                >
                  <span>
                    <span className="block font-mono text-[10px] tracking-widest text-ink/45 uppercase">
                      Next project · {pad2(((index + 1) % total) + 1)} / {pad2(total)}
                    </span>
                    <span className="block max-w-[200px] truncate text-sm font-semibold">{next.title}</span>
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-royal-600 text-white transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Archive (live GitHub repos with filter)                             */
/* ------------------------------------------------------------------ */
const FILTERS: ('All' | RepoCategory)[] = ['All', 'Machine Learning', 'Data Analytics', 'Web & Product'];

function categoryOf(r: GitHubRepo): RepoCategory {
  if (REPO_CATEGORY[r.name]) return REPO_CATEGORY[r.name];
  if (['HTML', 'TypeScript', 'JavaScript', 'Blade', 'PHP', 'CSS'].includes(r.language ?? '')) return 'Web & Product';
  return 'Machine Learning';
}

function prettyName(name: string) {
  return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function Archive({
  repos,
  loading,
  isLive,
  onRefresh,
}: {
  repos: GitHubRepo[];
  loading: boolean;
  isLive: boolean;
  onRefresh: () => void;
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const visible = useMemo(() => repos.filter((r) => !HIDDEN_REPOS.includes(r.name)), [repos]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: visible.length };
    visible.forEach((r) => {
      const k = categoryOf(r);
      c[k] = (c[k] ?? 0) + 1;
    });
    return c;
  }, [visible]);
  const shown = filter === 'All' ? visible : visible.filter((r) => categoryOf(r) === filter);

  return (
    <section id="archive" className="relative py-24 md:py-36">
      <div className="halftone halftone-fade pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          index="05"
          label="Archive"
          eyebrow="Straight from GitHub"
          title="All projects, filtered by discipline."
          action={
            <button
              onClick={onRefresh}
              className="inline-flex items-center gap-2 rounded-full border border-royal-200 bg-white px-4 py-2 text-xs font-medium text-ink/70 hover:border-royal-600"
            >
              <span className={`h-2 w-2 rounded-full ${isLive ? 'bg-emerald-500' : 'bg-sun-500'}`} />
              {isLive ? 'Live from GitHub' : 'Cached data'}
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          }
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono text-xs tracking-widest text-ink/50 uppercase">Filter by discipline</span>
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors"
              >
                {filter === f && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-royal-600" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                )}
                <span className={`relative ${filter === f ? 'text-white' : 'text-ink/65 hover:text-royal-600'}`}>
                  {f} <sup className={filter === f ? 'text-sun-300' : 'text-royal-500'}>{pad2(counts[f] ?? 0)}</sup>
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <p className="mb-6 font-mono text-xs text-ink/50">Showing {pad2(shown.length)} projects</p>

        <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((r) => (
              <motion.li
                layout
                key={r.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <SpotlightCard repo={r} category={categoryOf(r)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/Naoupal?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-royal-600"
          >
            <Github className="h-4 w-4" /> View all on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function SpotlightCard({ repo, category }: { repo: GitHubRepo; category: RepoCategory }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const desc = REPO_BILINGUAL_NOTES[repo.name]?.en ?? repo.description ?? 'No description yet.';
  const date = new Date(repo.pushed_at || repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

  return (
    <a
      href={repo.homepage || repo.html_url}
      target="_blank"
      rel="noreferrer"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-royal-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-royal-300 hover:shadow-[0_24px_50px_-24px_rgba(27,68,208,0.45)]"
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(260px circle at ${pos.x}% ${pos.y}%, rgba(253,184,19,0.22), transparent 70%)` }}
      />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full bg-royal-50 px-3 py-1 text-[11px] font-medium text-royal-700">{category}</span>
        {repo.homepage ? (
          <ExternalLink className="h-4 w-4 text-ink/40 group-hover:text-royal-600" />
        ) : (
          <ArrowUpRight className="h-4 w-4 text-ink/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-royal-600" />
        )}
      </div>
      <h3 className="relative mt-4 font-display text-lg leading-snug font-semibold group-hover:text-royal-600">
        {prettyName(repo.name)}
      </h3>
      <p className="relative mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/60">{desc}</p>
      <div className="relative mt-5 flex items-center gap-4 border-t border-royal-50 pt-4 font-mono text-[11px] text-ink/50">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-sun-500" /> {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1"><Star className="h-3 w-3" /> {repo.stargazers_count}</span>
        <span className="flex items-center gap-1"><GitFork className="h-3 w-3" /> {repo.forks_count}</span>
        <span className="ml-auto">{date}</span>
      </div>
    </a>
  );
}
