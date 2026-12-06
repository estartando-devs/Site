import { AlertTriangle } from 'lucide-react';
import { Button } from '../ui';

type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorState = ({
  message = 'Ocorreu um erro ao carregar os dados',
  onRetry,
}: ErrorStateProps) => (
  <div
    role="alert"
    className="flex flex-col justify-center items-center min-h-[50vh] text-center p-8 gap-4"
  >
    <div className="flex size-16 items-center justify-center rounded-2xl border border-warning/20 bg-warning/10 text-warning">
      <AlertTriangle className="size-8" aria-hidden="true" />
    </div>
    <p className="text-lg text-warning max-w-[500px] leading-relaxed">
      {message}
    </p>
    {onRetry && (
      <Button variant="outline" onClick={onRetry} className="mt-4">
        Tentar novamente
      </Button>
    )}
  </div>
);
