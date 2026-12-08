import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Github, Mail, MessageCircle, Send } from 'lucide-react';
import { GITHUB_USERNAME } from '../data/portfolioData';
import { PROFILE } from '../data/profile';
import { socialLinks } from './chrome';
import { CountUp, EASE, Magnetic, Marquee, Reveal, SectionHeading, Sparkle, useScrollTo } from './ui';

/* ------------------------------------------------------------------ */
/* GitHub contributions heatmap                                        */
/* ------------------------------------------------------------------ */
interface Day {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const LEVEL_BG = ['bg-royal-50', 'bg-royal-200', 'bg-royal-400', 'bg-royal-600', 'bg-sun-400'];

function emptyYear(): Day[] {
  const days: Day[] = [];
  const end = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    days.push({ date: d.toISOString().slice(0, 10), count: 0, level: 0 });
  }
  return days;
}

function useContributions() {
  const [days, setDays] = useState<Day[]>(emptyYear);
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    // API publik gratis yang membaca grafik kontribusi GitHub
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { contributions: Day[] }) => {
        if (cancelled) return;
        setDays(data.contributions);
        setStatus('ok');
      })
      .catch(() => !cancelled && setStatus('error'));
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    let total = 0;
    let longest = 0;
    let run = 0;
    let active = 0;
    days.forEach((d) => {
      total += d.count;
      if (d.count > 0) {
        active++;
        run++;
        longest = Math.max(longest, run);
      } else run = 0;
    });
    return { total, longest, activePct: days.length ? Math.round((active / days.length) * 100) : 0 };
  }, [days]);

  return { days, stats, status };
}

export function Contributions() {
  const { days, stats, status } = useContributions();
  const [hover, setHover] = useState<Day | null>(null);

  // susun per minggu (kolom), mulai Minggu
  const weeks = useMemo(() => {
    const out: (Day | null)[][] = [];
    if (!days.length) return out;
    const firstDow = new Date(days[0].date + 'T00:00:00').getDay();
    let week: (Day | null)[] = Array(firstDow).fill(null);
    days.forEach((d) => {
      week.push(d);
      if (week.length === 7) {
        out.push(week);
        week = [];
      }
    });
    if (week.length) out.push([...week, ...Array(7 - week.length).fill(null)]);
    return out;
  }, [days]);

  const monthLabels = useMemo(
    () =>
      weeks.map((w, i) => {
        const first = w.find(Boolean);
        if (!first) return '';
        const m = new Date(first.date + 'T00:00:00').toLocaleString('en-US', { month: 'short' });
        const prev = weeks[i - 1]?.find(Boolean);
        const pm = prev ? new Date(prev.date + 'T00:00:00').toLocaleString('en-US', { month: 'short' }) : '';
        return m !== pm ? m : '';
      }),
    [weeks],
  );

  return (
    <section id="contributions" className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading index="06" label="Contributions" eyebrow="Coding activity" title="Commits, one square at a time." />

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { v: stats.total, s: '', l: 'Contributions in the last year' },
            { v: stats.longest, s: ' days', l: 'Longest streak' },
            { v: stats.activePct, s: '%', l: 'Active days' },
          ].map((x, i) => (
            <Reveal key={x.l} delay={i * 0.08}>
              <div className={`rounded-3xl p-6 ${i === 0 ? 'bg-royal-600 text-white' : 'border border-royal-100 bg-paper'}`}>
                <CountUp
                  key={`${x.l}-${x.v}`}
                  value={x.v}
                  suffix={x.s}
                  className={`font-display text-4xl font-bold md:text-5xl ${i === 0 ? 'text-sun-400' : 'text-royal-600'}`}
                />
                <p className={`mt-1 text-sm ${i === 0 ? 'text-white/75' : 'text-ink/55'}`}>{x.l}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 rounded-3xl border border-royal-100 bg-paper p-5 md:p-7">
            <div className="no-scrollbar overflow-x-auto" data-lenis-prevent-horizontal>
              <div className="inline-flex min-w-full flex-col gap-1">
                <div className="ml-8 flex gap-[3px] font-mono text-[10px] text-ink/45">
                  {monthLabels.map((m, i) => (
                    <span key={i} className="w-[11px] shrink-0 overflow-visible whitespace-nowrap md:w-[13px] lg:w-[17px]">{m}</span>
                  ))}
                </div>
                <div className="flex gap-[3px]">
                  <div className="mr-1 flex w-7 flex-col gap-[3px] font-mono text-[10px] text-ink/45">
                    {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => (
                      <span key={i} className="h-[11px] leading-[11px] md:h-[13px] lg:h-[17px] md:leading-[13px] lg:leading-[17px]">{d}</span>
                    ))}
                  </div>
                  {weeks.map((w, wi) => (
                    <div key={wi} className="flex flex-col gap-[3px]">
                      {w.map((d, di) =>
                        d ? (
                          <motion.span
                            key={di}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: wi * 0.012, duration: 0.3, ease: EASE }}
                            onPointerEnter={() => setHover(d)}
                            onPointerLeave={() => setHover(null)}
                            className={`h-[11px] w-[11px] rounded-[3px] md:h-[13px] lg:h-[17px] md:w-[13px] lg:w-[17px] ${LEVEL_BG[d.level]} transition-transform hover:scale-150 ${status === 'loading' ? 'animate-pulse' : ''}`}
                          />
                        ) : (
                          <span key={di} className="h-[11px] w-[11px] md:h-[13px] lg:h-[17px] md:w-[13px] lg:w-[17px]" />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-ink/55">
              <span className="font-mono">
                {hover
                  ? `${hover.count} contribution${hover.count === 1 ? '' : 's'} on ${new Date(hover.date + 'T00:00:00').toDateString()}`
                  : status === 'error'
                    ? 'Could not load contribution data right now.'
                    : 'Hover a square to see the details'}
              </span>
              <span className="flex items-center gap-1.5">
                Less
                {LEVEL_BG.map((c) => (
                  <span key={c} className={`h-3 w-3 rounded-[3px] ${c}`} />
                ))}
                More
              </span>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-royal-600 hover:underline"
              >
                <Github className="h-4 w-4" /> @{GITHUB_USERNAME}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact + Footer                                                    */
/* ------------------------------------------------------------------ */
export function Contact() {
  const scrollTo = useScrollTo();
  const [copied, setCopied] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden bg-royal-600 pt-24 text-white md:pt-36">
      <div className="halftone-light pointer-events-none absolute inset-0" />
      <Sparkle className="float-y pointer-events-none absolute top-20 right-[8%] h-40 w-40 opacity-80" color="#fdb813" />
      <Sparkle className="float-y pointer-events-none absolute bottom-40 left-[4%] h-28 w-28 opacity-50 [animation-delay:-2s]" color="#ffffff" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading index="07" label="Contact" eyebrow="Get in touch" title="Have a dataset, a role, or an idea?" dark />

        <h2 className="font-display text-[15vw] leading-[0.85] font-bold tracking-tight md:text-[9rem]">
          <span className="block overflow-hidden pb-[0.14em]">
            <motion.span
              className="block"
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE }}
            >
              Let's Work
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.14em]">
            <motion.span
              className="block text-sun-400"
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            >
              Together.
            </motion.span>
          </span>
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col">
            <p className="font-mono text-xs tracking-[0.25em] text-white/60 uppercase">Or reach me directly</p>
            <div className="mt-4">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group inline-flex max-w-full items-center gap-3 rounded-full bg-sun-400 py-2.5 pr-2.5 pl-5 font-display font-semibold text-royal-800 transition-colors hover:bg-white md:text-lg"
                >
                  <Mail className="h-5 w-5 shrink-0" /> <span className="truncate">{PROFILE.email}</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-royal-600 text-white transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </a>
              </Magnetic>
            </div>
            <div className="mt-3 flex items-center gap-5">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(PROFILE.email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="text-sm text-white/70 underline underline-offset-4 hover:text-white"
              >
                {copied ? 'Copied ✓' : 'Copy email'}
              </button>
              {PROFILE.whatsapp && (
                <a
                  href={`https://wa.me/${PROFILE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-sun-400"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              )}
            </div>

            <ul className="mt-10 border-t border-white/20">
              {socialLinks().map(({ label, href, Icon }) => (
                <li key={label} className="border-b border-white/20">
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="group flex items-center justify-between py-4 text-lg font-medium transition-all hover:pl-2 hover:text-sun-400"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5" /> {label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-50 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-20 border-y border-white/15 py-5">
        <Marquee
          items={['Data Science', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Analytics', 'Design']}
          speed={35}
          renderItem={(t) => (
            <span className="text-stroke mx-6 inline-flex items-center gap-6 font-display text-4xl font-bold md:text-6xl" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.6)' }}>
              {t} <span className="text-sun-400 [-webkit-text-stroke:0]">✦</span>
            </span>
          )}
        />
      </div>

      <footer className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-white/65 md:flex-row md:px-10">
        <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        <p className="font-mono text-xs">Built with React · Motion · Tailwind</p>
        <button
          onClick={() => scrollTo(0)}
          className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 hover:border-sun-400 hover:text-sun-400"
        >
          Back to top <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
        </button>
      </footer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact form                                                        */
/* ------------------------------------------------------------------ */
const TOPICS = ['Job / Internship', 'Freelance project', 'Collaboration', 'Just saying hi'];

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const key = PROFILE.contactForm.web3formsAccessKey;

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio] ${form.topic} — ${form.name}`;
    if (!key) {
      // Tanpa layanan form: buka aplikasi email pengunjung dengan pesan yang sudah terisi
      const body = `${form.message}\n\n— ${form.name} (${form.email})`;
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, subject, ...form }),
      });
      const data = await res.json();
      setStatus(data.success ? 'sent' : 'error');
      if (data.success) setForm({ name: '', email: '', topic: TOPICS[0], message: '' });
    } catch {
      setStatus('error');
    }
  };

  const field =
    'peer w-full rounded-2xl border-2 border-royal-100 bg-paper px-4 pt-6 pb-2 text-ink outline-none transition-colors placeholder-transparent focus:border-royal-600 focus:bg-white';
  const label =
    'pointer-events-none absolute top-2 left-4 text-[11px] font-medium text-ink/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-royal-600';

  return (
    <form onSubmit={submit} className="relative rounded-[2rem] bg-white p-6 text-ink shadow-2xl md:p-8">
      <Sparkle className="absolute -top-8 -right-8 h-24 w-24" color="#fdb813" />
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-royal-600 text-sun-400">
          <Send className="h-5 w-5" />
        </span>
        <div>
          <p className="font-display text-xl font-semibold">Send a message</p>
          <p className="text-sm text-ink/55">I usually reply within 1–2 days.</p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setForm((f) => ({ ...f, topic: t }))}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
              form.topic === t ? 'bg-sun-400 text-royal-800' : 'bg-royal-50 text-ink/60 hover:bg-royal-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="relative block">
          <input required value={form.name} onChange={set('name')} placeholder="Name" className={field} />
          <span className={label}>Your name</span>
        </label>
        <label className="relative block">
          <input required type="email" value={form.email} onChange={set('email')} placeholder="Email" className={field} />
          <span className={label}>Email address</span>
        </label>
      </div>
      <label className="relative mt-4 block">
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={set('message')}
          placeholder="Message"
          className={`${field} resize-none`}
        />
        <span className={label}>Tell me about your project or role…</span>
      </label>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-ink/50" aria-live="polite">
          {status === 'sent' && (key ? '✓ Message sent, thank you!' : '✓ Your email app has been opened.')}
          {status === 'error' && 'Something went wrong. Please email me directly.'}
          {status === 'idle' && <>{form.message.length} characters</>}
          {status === 'sending' && 'Sending…'}
        </p>
        <Magnetic strength={0.2}>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="group inline-flex items-center gap-3 rounded-full bg-royal-600 py-3 pr-3 pl-6 font-medium text-white transition-colors hover:bg-royal-700 disabled:opacity-60"
          >
            Send message
            <span className="grid h-8 w-8 place-items-center rounded-full bg-sun-400 text-royal-700 transition-transform group-hover:translate-x-1 group-hover:-rotate-12">
              <Send className="h-4 w-4" />
            </span>
          </button>
        </Magnetic>
      </div>
    </form>
  );
}
