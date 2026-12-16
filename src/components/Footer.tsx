import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import SocialLinks from './SocialLinks';
import { Reveal } from './ui';

/** Contact call-to-action + site footer. */
export default function Footer({ profile }: { profile: Profile }) {
  const email = profile.social.email ?? '';
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer>
      <section id="contact" aria-labelledby="contact-title" className="container-x py-20 sm:py-28">
        <Reveal className="card relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[100px]" />
          <p className="eyebrow relative">
            <span className="text-zinc-600">05 /</span> Contact
          </p>
          <h2 id="contact-title" className="relative mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            Building something with AI or data? Let's talk.
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-zinc-400">
            {profile.availability}. I usually reply within a day.
          </p>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${email}`} className="btn-primary">
              Email me <ArrowUpRight size={15} />
            </a>
            <button type="button" onClick={copy} className="btn-ghost font-mono text-xs" aria-live="polite">
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? 'Copied' : email}
            </button>
          </div>
          {profile.social.linkedin && (
            <p className="relative mt-6 text-sm text-zinc-500">
              or find me on{' '}
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="link-u">
                LinkedIn
              </a>
            </p>
          )}
        </Reveal>
      </section>

      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript & Tailwind.
          </p>
          <div className="flex items-center gap-2">
            <SocialLinks social={profile.social} />
            <a href="#top" aria-label="Back to top" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:text-zinc-100">
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
