import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import { GitBranch, Mail, ExternalLink, Briefcase } from 'lucide-react';

interface LinkIconProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  platform: 'github' | 'linkedin' | 'fiverr' | 'twitter' | 'email' | 'website';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const platformIcons = {
  github: GitBranch,
  linkedin: ExternalLink,
  fiverr: Briefcase,
  twitter: ExternalLink,
  email: Mail,
  website: ExternalLink,
};

const platformLabels = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  fiverr: 'Fiverr',
  twitter: 'Twitter',
  email: 'Email',
  website: 'Website',
};

const platformAriaLabels = {
  github: 'View GitHub profile',
  linkedin: 'View LinkedIn profile',
  fiverr: 'View Fiverr profile',
  twitter: 'View Twitter profile',
  email: 'Send email',
  website: 'Visit website',
};

export const LinkIcon = forwardRef<HTMLAnchorElement, LinkIconProps>(
  ({ className, platform, size = 'md', showLabel = false, children, 'aria-label': ariaLabel, ...props }, ref) => {
    const Icon = platformIcons[platform];
    const label = platformLabels[platform];
    const defaultAriaLabel = platformAriaLabels[platform];

    const sizes = {
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-12 h-12 text-lg',
    };

    const iconSizes = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    return (
      <a
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-lg bg-border-light text-text-muted',
          'transition-all duration-150',
          'hover:bg-accent-light hover:text-accent',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
          sizes[size],
          className
        )}
        aria-label={ariaLabel || defaultAriaLabel}
        {...props}
      >
        <Icon className={cn(iconSizes[size], 'flex-shrink-0')} aria-hidden="true" />
        {showLabel && <span className="font-medium">{label}</span>}
        {children}
      </a>
    );
  }
);

LinkIcon.displayName = 'LinkIcon';
