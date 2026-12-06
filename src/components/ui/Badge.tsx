import { HTMLAttributes } from 'react';
import { cn } from './cn';

export type BadgeVariant =
  | 'default'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const variants: Record<BadgeVariant, string> = {
  default: 'bg-foreground/5 text-muted-foreground border-border-subtle',
  brand: 'bg-brand-teal/10 text-brand-ink border-brand-teal/20',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  danger: 'bg-danger/10 text-danger border-danger/20',
  info: 'bg-info/10 text-info border-info/20',
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

export const Badge = ({
  variant = 'default',
  className,
  ...props
}: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider',
      variants[variant],
      className,
    )}
    {...props}
  />
);
