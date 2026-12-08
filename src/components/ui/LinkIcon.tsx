import { forwardRef, type AnchorHTMLAttributes, useState } from 'react';
import { cn } from '../../utils/cn';
import { ExternalLink, Mail, Briefcase } from 'lucide-react';
import { isTelegramWebView, telegramOpenLink } from '../../utils/telegram';

interface LinkIconProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  platform: 'github' | 'linkedin' | 'fiverr' | 'email' | 'website';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const platformLabels = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  fiverr: 'Fiverr',
  email: 'Email',
  website: 'Website',
};

const platformAriaLabels = {
  github: 'View GitHub profile',
  linkedin: 'View LinkedIn profile',
  fiverr: 'View Fiverr profile',
  email: 'Send email',
  website: 'Visit website',
};

const sizes = {
  sm: { box: 'w-9 h-9', text: 'text-xs', icon: 'w-4 h-4' },
  md: { box: 'w-10 h-10', text: 'text-sm', icon: 'w-[18px] h-[18px]' },
  lg: { box: 'w-11 h-11', text: 'text-base', icon: 'w-5 h-5' },
};

export const LinkIcon = forwardRef<HTMLAnchorElement, LinkIconProps>(
  (
    {
      className,
      platform,
      size = 'md',
      showLabel = false,
      children,
      'aria-label': ariaLabel,
      href,
      onClick,
      ...props
    },
    ref
  ) => {
    const label = platformLabels[platform];
    const s = sizes[size];
    const isExternal = platform !== 'email';
    const [isTelegram] = useState(() => isTelegramWebView());

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (onClick) onClick(e);
      if (e.defaultPrevented) return;

      if (isExternal && href && isTelegram) {
        e.preventDefault();
        telegramOpenLink(href);
      }
      // For email links or non-Telegram, let default behavior handle it
    };

    const renderIcon = () => {
      switch (platform) {
        case 'github':
          return <GitHubIcon className={cn(s.icon, 'flex-shrink-0')} />;
        case 'linkedin':
          return <LinkedInIcon className={cn(s.icon, 'flex-shrink-0')} />;
        case 'fiverr':
          return <Briefcase className={cn(s.icon, 'flex-shrink-0')} aria-hidden="true" />;
        case 'email':
          return <Mail className={cn(s.icon, 'flex-shrink-0')} aria-hidden="true" />;
        default:
          return <ExternalLink className={cn(s.icon, 'flex-shrink-0')} aria-hidden="true" />;
      }
    };

    return (
      <a
        ref={ref}
        href={href}
        target={isExternal && !isTelegram ? '_blank' : undefined}
        rel={isExternal && !isTelegram ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white/[0.04] text-text-muted',
          'transition-[color,background-color,border-color] duration-150',
          'hover:bg-white/[0.09] hover:border-border-strong hover:text-text',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
          showLabel ? `px-3.5 py-2 ${s.text}` : s.box,
          className
        )}
        aria-label={ariaLabel || platformAriaLabels[platform]}
        {...props}
      >
        {renderIcon()}
        {showLabel && <span className="font-medium">{label}</span>}
        {children}
      </a>
    );
  }
);

LinkIcon.displayName = 'LinkIcon';
