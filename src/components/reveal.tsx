'use client';

import { motion } from 'framer-motion';
import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

function Reveal({ className, children, delay = 0 }: HTMLAttributes<HTMLDivElement> & { delay?: number; children: ReactNode }) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export { Reveal };