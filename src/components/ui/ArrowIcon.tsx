import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Arrow that points toward the end of the line: right in LTR, left in RTL. */
export function ArrowIcon({ className }: { className?: string }) {
  return <ArrowRight aria-hidden="true" className={cn('size-4 rtl:rotate-180', className)} />;
}
