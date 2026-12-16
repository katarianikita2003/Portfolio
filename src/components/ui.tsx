import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Fades content up once as it enters the viewport. Respects reduced-motion. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface SectionProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
}

/** Consistent section shell: numbered eyebrow, heading, optional right-side slot. */
export function Section({ id, index, eyebrow, title, children, aside }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-x py-20 sm:py-28">
      <Reveal className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">
            <span className="text-zinc-600">{index} /</span> {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            {title}
          </h2>
        </div>
        {aside}
      </Reveal>
      {children}
    </section>
  );
}
