import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'neutral' | 'success' | 'error' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center gap-1.5 font-medium rounded-full transition-colors duration-150';

    const variants = {
      default: 'bg-accent-light text-accent-bright border border-accent-bright/25',
      neutral: 'bg-white/[0.05] text-text-muted border border-white/[0.08]',
      success: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25',
      error: 'bg-red-500/15 text-red-300 border border-red-400/25',
      outline: 'border border-border-strong text-text-muted hover:text-text hover:bg-white/[0.04]',
    };

    const sizes = {
      sm: 'px-2.5 py-0.5 text-xs',
      md: 'px-3 py-1 text-xs',
    };

    return (
      <span
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
