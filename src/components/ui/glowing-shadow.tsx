import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type GlowingShadowProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function GlowingShadow({
  children,
  className,
  contentClassName,
}: GlowingShadowProps) {
  return (
    <div className={cn('glowing-shadow-shell', className)}>
      <div className="glowing-shadow-orbit" aria-hidden="true" />
      <div className={cn('glowing-shadow-content', contentClassName)}>{children}</div>
    </div>
  );
}
