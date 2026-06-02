import * as React from 'react';

import { cn } from '@/lib/utils';

function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('inline-flex items-center rounded-full border border-[#e6d5c7] bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/70 shadow-sm', className)}
      {...props}
    />
  );
}

export { Badge };