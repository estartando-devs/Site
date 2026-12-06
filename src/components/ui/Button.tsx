import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from './cn';

export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-all duration-200 ease-brand focus-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0';

const variants: Record<ButtonVariant, string> = {
  default: 'bg-brand-teal text-surface-dark shadow-glow hover:bg-brand-teal/90',
  secondary:
    'bg-surface-variant text-foreground border border-border-subtle hover:bg-surface-variant/70',
  outline:
    'border border-border-subtle bg-transparent text-foreground hover:bg-foreground/5 hover:border-brand-teal/40',
  ghost:
    'bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
  link: 'bg-transparent text-brand-ink underline-offset-4 hover:underline',
  destructive: 'bg-danger-solid text-white hover:bg-danger-solid/90',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs rounded-xl',
  md: 'px-6 py-3.5 text-sm rounded-xl',
  lg: 'px-8 py-4 text-base rounded-2xl',
  icon: 'size-10 rounded-xl',
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export const buttonClasses = ({
  variant = 'default',
  size = 'md',
  className,
}: StyleProps & { className?: string } = {}) =>
  cn(base, variants[variant], variant !== 'link' && sizes[size], className);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleProps;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, className, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  ),
);
Button.displayName = 'Button';
