import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import type { Socials } from '../types/portfolio';

const ITEMS = [
  { key: 'github', label: 'GitHub', Icon: Github },
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'twitter', label: 'X (Twitter)', Icon: Twitter },
  { key: 'email', label: 'Email', Icon: Mail },
] as const;

/** Icon row; any empty social is skipped automatically. */
export default function SocialLinks({ social, className = '' }: { social: Socials; className?: string }) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {ITEMS.map(({ key, label, Icon }) => {
        const value = social[key];
        if (!value) return null;
        const href = key === 'email' ? `mailto:${value}` : value;
        return (
          <li key={key}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              className="grid h-9 w-9 place-items-center rounded-full text-zinc-400 transition hover:bg-white/[0.06] hover:text-zinc-100"
            >
              <Icon size={17} strokeWidth={1.75} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
