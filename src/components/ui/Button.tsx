import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

interface CommonButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

type AsButtonProps = CommonButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
    href?: never;
  };

type AsAnchorProps = CommonButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
    disabled?: never;
  };

export type ButtonProps = AsButtonProps | AsAnchorProps;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading,
      children,
      leftIcon,
      as = 'button',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] transition-[color,background-color,border-color,box-shadow,transform] duration-150 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.985]';

    const variants = {
      primary:
        'bg-[#f5f5f7] text-[#08090c] hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.45),0_8px_20px_-6px_rgba(255,255,255,0.18)]',
      secondary:
        'bg-white/[0.06] text-text border border-white/[0.12] hover:bg-white/[0.1] hover:border-white/[0.2]',
      ghost:
        'text-text-muted hover:text-text hover:bg-white/[0.06]',
      outline:
        'border border-accent-bright/35 text-accent-bright bg-accent-light/50 hover:bg-accent-light hover:border-accent-bright/60',
    };

    const sizes = {
      sm: 'px-3.5 py-2 text-sm min-h-[38px]',
      md: 'px-5 py-2.5 text-[0.9375rem] min-h-[44px]',
      lg: 'px-7 py-3 text-base min-h-[50px]',
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    const content = (
      <>
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {children}
      </>
    );

    if (as === 'a') {
      const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...anchorProps}>
          {content}
        </a>
      );
    }

    const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
    const isDisabled = buttonProps.disabled || loading;

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        {...buttonProps}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
