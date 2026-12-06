import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from '../../ui';

type StepperProps = {
  step: number;
  steps: ReactNode[];
  onStepClick?: (idx: number) => void;
  isStepEnabled?: (idx: number) => boolean;
};

export const Stepper = ({
  step,
  steps,
  onStepClick,
  isStepEnabled,
}: StepperProps) => (
  <nav aria-label="Etapas da inscrição">
    <ol className="flex items-center justify-center gap-2 mb-12">
      {steps.map((icon, idx) => {
        const isCompleted = step > idx;
        const isCurrent = step === idx;
        const isInteractive =
          !!onStepClick &&
          !isCurrent &&
          (isStepEnabled ? isStepEnabled(idx) : true);

        return (
          <li key={idx} className="flex items-center">
            <button
              type="button"
              disabled={!isInteractive}
              onClick={isInteractive ? () => onStepClick?.(idx) : undefined}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Etapa ${idx + 1} de ${steps.length}${
                isCompleted ? ' (concluída)' : ''
              }`}
              className={cn(
                'focus-ring flex items-center justify-center rounded-xl size-10 sm:size-12 border transition-all duration-300 ease-brand motion-reduce:transition-none',
                isCurrent
                  ? 'bg-brand-teal text-surface-dark border-brand-teal shadow-glow motion-safe:scale-110'
                  : isCompleted
                  ? 'bg-brand-teal/20 text-brand-ink border-brand-teal/30'
                  : 'bg-surface-variant/30 text-muted-foreground border-border-subtle',
                isInteractive
                  ? 'cursor-pointer hover:bg-foreground/5'
                  : 'cursor-default',
              )}
            >
              <span className="size-5 sm:size-6 flex items-center justify-center">
                {icon}
              </span>
            </button>

            {idx < steps.length - 1 && (
              <div
                aria-hidden="true"
                className="w-4 sm:w-8 h-px bg-border-subtle mx-1"
              >
                <motion.div
                  className="h-full bg-brand-teal/50"
                  initial={{ width: 0 }}
                  animate={{ width: isCompleted ? '100%' : 0 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
