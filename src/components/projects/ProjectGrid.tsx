'use client';

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

const spanClass = { 4: 'lg:col-span-4', 6: 'lg:col-span-6', 8: 'lg:col-span-8', 12: 'lg:col-span-12' } as const;

/** Animated asymmetric grid. Children are pre-rendered cards keyed by slug. */
export function ProjectGrid({ items }: { items: { key: string; span: 4 | 6 | 8 | 12; node: ReactNode }[] }) {
  const reduce = useReducedMotion();
  return (
    <LayoutGroup>
      <motion.ul layout={!reduce} className="grid gap-x-10 gap-y-20 lg:grid-cols-12 lg:gap-y-24">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => (
            <motion.li
              key={item.key}
              layout={!reduce}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={cn(spanClass[item.span])}
            >
              {item.node}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
