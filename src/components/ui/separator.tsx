import { cn } from '@/lib/utils';

function Separator({ className }: { className?: string }) {
  return <div className={cn('h-px w-full bg-gradient-to-r from-transparent via-[#e3c9b4] to-transparent', className)} />;
}

export { Separator };