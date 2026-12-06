import { Loader2 } from 'lucide-react';
import { cn } from './cn';

type SpinnerProps = {
  className?: string;
  label?: string;
};

export const Spinner = ({ className, label = 'Carregando' }: SpinnerProps) => (
  <Loader2
    role="status"
    aria-label={label}
    className={cn('size-4 animate-spin motion-reduce:animate-none', className)}
  />
);
