import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import avatar from '../assets/avatar.webp';
import type { Profile, Stat } from '../types/portfolio';
import SocialLinks from './SocialLinks';

/** Live local time for the profile's timezone — a small signal that the page is current. */
function useLocalTime(timeZone: string) {
  const fmt = () => new Intl.DateTimeFormat('en-IN', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return time;
}

export default function HeroSection({ profile, stats }: { profile: Profile; stats: Stat[] }) {
  const reduce = useReducedMotion();
  const time = useLocalTime(profile.timezone);
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-500/[0.13] blur-[120px]" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.a
            {...fade(0)}
            href={profile.current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-2 pr-3 text-xs text-zinc-300 transition hover:border-white/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.current.title} @ <span className="font-medium text-zinc-100">{profile.current.company}</span>
            <ArrowUpRight size={12} className="text-zinc-500 transition group-hover:text-zinc-200" />
          </motion.a>

          <motion.h1 {...fade(0.08)} className="mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.035em] text-zinc-50 sm:text-6xl">
            Hi, I'm {profile.firstName}.
            <span className="mt-2 block bg-gradient-to-r from-zinc-300 via-violet-300 to-violet-400 bg-clip-text text-[0.62em] font-medium leading-[1.2] tracking-[-0.02em] text-transparent">
              {profile.headline}
            </span>
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group">
              View my work <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </a>
            <a href={`mailto:${profile.social.email}`} className="btn-ghost">
              Get in touch
            </a>
            <SocialLinks social={{ ...profile.social, email: undefined }} className="ml-1" />
          </motion.div>

          <motion.p {...fade(0.3)} className="mt-8 flex items-center gap-2 font-mono text-xs text-zinc-500">
            <MapPin size={12} /> {profile.location} · {time} IST
          </motion.p>
        </div>

        <motion.figure
          {...(reduce ? {} : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] } })}
          className="relative mx-auto w-full max-w-[380px]"
        >
          <div aria-hidden className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-violet-400/50 via-white/5 to-transparent" />
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-2">
            <img
              src={avatar}
              alt={`Portrait illustration of ${profile.name}`}
              width={560}
              height={560}
              fetchPriority="high"
              className="aspect-square w-full rounded-[1.6rem] object-cover"
            />
          </div>
          <figcaption className="card absolute -bottom-5 left-3 flex items-center gap-3 px-4 py-3 shadow-2xl shadow-black/50 sm:-left-8">
            <span className="font-mono text-[11px] leading-tight text-zinc-500">
              <span className="text-violet-300">const</span> focus = <br />
              <span className="text-zinc-200">['agents', 'full-stack', 'data']</span>
            </span>
          </figcaption>
        </motion.figure>
      </div>

      <div className="container-x relative mt-20 sm:mt-24">
        <dl className="grid grid-cols-2 divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900/50 sm:grid-cols-4 sm:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="border-white/[0.06] p-5 odd:border-r sm:border-0 sm:p-6 [&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-b-0">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">{s.value}</span>
                <span className="mt-1 block text-xs leading-snug text-zinc-500 sm:text-sm">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
