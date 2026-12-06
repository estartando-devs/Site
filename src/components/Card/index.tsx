import { HTMLAttributes, PropsWithChildren } from 'react';

export type CardProps = HTMLAttributes<HTMLDivElement>;

export const Card = ({
  children,
  className = '',
  ...props
}: PropsWithChildren<CardProps>) => (
  <div
    className={`flex rounded-2xl border border-border-subtle bg-surface-container shadow-card ${className}`}
    {...props}
  >
    {children}
  </div>
);
