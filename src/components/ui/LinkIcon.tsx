import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import { GitBranch, ExternalLink, Mail, Briefcase } from 'lucide-react';

interface LinkIconProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  platform: 'github' | 'linkedin' | 'fiverr' | 'email' | 'website';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const platformIcons = {
  github: GitBranch,
  linkedin: ExternalLink,
  fiverr: Briefcase,
  email: Mail,
  website: ExternalLink,
};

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
  sm: { box: 'w-8 h-8', text: 'text-sm', icon: 'w-4 h-4' },
  md: { box: 'w-10 h-10', text: 'text-base', icon: 'w-5 h-5' },
  lg: { box: 'w-12 h-12', text: 'text-lg', icon: 'w-6 h-6' },
};

export const LinkIcon = forwardRef<HTMLAnchorElement, LinkIconProps>(
  ({ className, platform, size = 'md', showLabel = false, children, 'aria-label': ariaLabel, ...props }, ref) => {
    const Icon = platformIcons[platform];
    const label = platformLabels[platform];
    const s = sizes[size];

    return (
      <a
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-lg bg-border-light text-text-muted',
          'transition-all duration-150',
          'hover:bg-accent-light hover:text-accent',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
          showLabel
            ? `flex flex-col items-center justify-center text-center w-auto min-w-[44px] px-3 py-2 ${s.text}`
            : `flex items-center justify-center ${s.box} ${s.text}`,
          className
        )}
        aria-label={ariaLabel || platformAriaLabels[platform]}
        {...props}
      >
        <Icon className={cn(s.icon, 'flex-shrink-0')} aria-hidden="true" />
        {showLabel && <span className="font-medium">{label}</span>}
        {children}
      </a>
    );
  }
);

LinkIcon.displayName = 'LinkIcon';

interface LinkIconProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  platform: 'github' | 'linkedin' | 'fiverr' | 'email' | 'website';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}