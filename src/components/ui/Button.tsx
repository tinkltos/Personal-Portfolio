import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  as?: 'button' | 'a';
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, leftIcon, as = 'button', href, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary: 'bg-accent text-white hover:bg-accent-hover focus-visible:ring-accent',
      secondary: 'bg-bg-elevated text-text border border-border hover:bg-border-light focus-visible:ring-border',
      ghost: 'text-text hover:bg-border-light focus-visible:ring-border',
      outline: 'border border-accent text-accent hover:bg-accent-light focus-visible:ring-accent',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm min-h-[40px]',
      md: 'px-6 py-2.5 text-base min-h-[48px]',
      lg: 'px-8 py-3 text-lg min-h-[56px]',
    };

    const Component = as === 'a' ? 'a' : 'button';

    return (
      <Component
        ref={ref as React.Ref<HTMLButtonElement | HTMLAnchorElement>}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={as === 'button' ? (disabled || loading) : undefined}
        href={as === 'a' ? href : undefined}
        aria-disabled={as === 'button' ? (disabled || loading) : undefined}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {children}
      </Component>
    );
  }
);

Button.displayName = 'Button';
