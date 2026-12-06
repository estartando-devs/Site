import Link from 'next/link';
import { PropsWithChildren } from 'react';

type LinkProps = {
  color?: 'primary' | 'purple' | 'white';
  href: string;
  legacyBehavior?: boolean;
  className?: string;
};

const colorMapping = {
  primary: 'bg-brand-teal text-surface-dark shadow-glow',
  purple: 'bg-brand-purple text-white shadow-glow-purple',
  white: 'bg-foreground text-surface-dark shadow-card',
};

const LinkWrapper = ({
  color = 'primary',
  children,
  href,
  legacyBehavior,
  className = '',
  ...props
}: PropsWithChildren<LinkProps>) => (
  <div
    className={`inline-flex items-center justify-center rounded-xl font-bold transition-all hover:opacity-90 ${colorMapping[color]} ${className}`}
    {...props}
  >
    <Link
      href={href}
      legacyBehavior={legacyBehavior}
      className="focus-ring w-full rounded-xl text-center py-3.5 px-6 no-underline text-inherit"
    >
      {children}
    </Link>
  </div>
);

export { LinkWrapper };
