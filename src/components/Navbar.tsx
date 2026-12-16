import { useEffect, useState } from 'react';
import { Command, Menu, X } from 'lucide-react';

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

/** Sticky header with scroll-spy and a mobile sheet. */
export default function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open ? 'border-b border-white/[0.06] bg-ink-950/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm font-medium text-zinc-100">
          nikita<span className="text-violet-400">.</span>saini
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                  active === id ? 'bg-white/[0.06] text-zinc-100' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command menu"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-white/25 hover:text-zinc-200 sm:flex"
          >
            <Command size={12} /> {isMac ? '⌘' : 'Ctrl'} K
          </button>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full text-zinc-300 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-x flex flex-col gap-1 pb-5 md:hidden">
          {NAV.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-zinc-200 hover:bg-white/[0.05]">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
