import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Copy, ExternalLink, Hash, Search } from 'lucide-react';
import type { Profile, ProjectItem } from '../types/portfolio';
import { NAV } from './Navbar';

interface Action {
  id: string;
  label: string;
  group: string;
  icon: typeof Hash;
  run: () => void;
}

/** ⌘K / Ctrl+K menu to jump around the page and open links from the keyboard. */
export default function CommandPalette({
  open,
  setOpen,
  profile,
  projects,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  profile: Profile;
  projects: ProjectItem[];
}) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<Action[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    const openUrl = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer');
    const s = profile.social;
    return [
      ...NAV.map((n) => ({ id: `nav-${n.id}`, label: n.label, group: 'Navigate', icon: Hash, run: go(n.id) })),
      ...projects
        .filter((p) => p.links.live || p.links.code)
        .map((p) => ({ id: `p-${p.id}`, label: p.title, group: 'Projects', icon: ExternalLink, run: openUrl((p.links.live ?? p.links.code)!) })),
      ...(s.github ? [{ id: 'gh', label: 'GitHub', group: 'Links', icon: ExternalLink, run: openUrl(s.github) }] : []),
      ...(s.linkedin ? [{ id: 'li', label: 'LinkedIn', group: 'Links', icon: ExternalLink, run: openUrl(s.linkedin) }] : []),
      ...(s.email
        ? [{ id: 'mail', label: 'Copy email address', group: 'Links', icon: Copy, run: () => void navigator.clipboard?.writeText(s.email!) }]
        : []),
    ];
  }, [profile, projects]);

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const select = (a?: Action) => {
    if (!a) return;
    setOpen(false);
    a.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') select(filtered[index]);
  };

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/60"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Search size={16} className="text-zinc-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Jump to a section or open a link…"
                aria-label="Search commands"
                className="h-12 flex-1 bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="font-mono text-[10px] text-zinc-500">ESC</kbd>
            </div>
            <ul role="listbox" className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-zinc-500">No results</li>}
              {filtered.map((a, i) => {
                const header = a.group !== lastGroup ? a.group : null;
                lastGroup = a.group;
                const Icon = a.icon;
                return (
                  <li key={a.id} role="option" aria-selected={i === index}>
                    {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-wider text-zinc-600">{header}</p>}
                    <button
                      type="button"
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => select(a)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${
                        i === index ? 'bg-white/[0.06] text-zinc-100' : 'text-zinc-400'
                      }`}
                    >
                      <Icon size={14} className="text-zinc-500" />
                      <span className="flex-1">{a.label}</span>
                      {i === index && <ArrowRight size={13} className="text-zinc-500" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
