import { CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FC } from 'react';
import { Button } from '../../ui';

interface RequirementsModalProps {
  open: boolean;
  onClose: () => void;
  track: string | null;
}

export const RequirementsModal: FC<RequirementsModalProps> = ({
  open,
  onClose,
  track,
}) => {
  const isImpulso = track === 'impulso';

  const requirements = isImpulso
    ? [
        'Cursando ou concluído o 3º ano do Ensino Médio',
        'Desejo de ingressar na área de tecnologia ou transição',
        'Atender aos pré-requisitos específicos do curso',
        'Disponibilidade para aulas noturnas (Ter/Qui)',
        'Comprometimento com as entregas semanais',
      ]
    : [
        'Cursando ou concluído o 3º ano do Ensino Médio',
        'Desejo de ingressar na área de tecnologia ou transição',
        'Comprometimento com as entregas semanais',
      ];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-surface-deep/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            role="dialog"
            aria-modal="true"
            className="bg-surface-container border border-border-subtle text-foreground rounded-3xl shadow-card max-w-2xl w-full relative z-10 overflow-hidden max-h-[85vh] flex flex-col"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple to-brand-teal" />

            <button
              onClick={onClose}
              aria-label="Fechar"
              className="focus-ring absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground hover:bg-foreground/5 rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            <header className="shrink-0 flex flex-col items-center text-center space-y-4 p-8 pb-4">
              <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple-ink border border-brand-purple/20">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-bold font-display">
                  Requisitos Mínimos
                </h2>
                <p className="text-muted-foreground font-medium">
                  {isImpulso
                    ? 'Esta trilha é voltada para quem já possui conhecimentos base.'
                    : 'Esta trilha é voltada para quem está começando do zero.'}
                </p>
              </div>
            </header>

            <div className="flex-1 min-h-0 overflow-y-auto px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requirements.map((req, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 bg-sunken rounded-2xl border border-border-subtle"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-ink shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground/90 font-medium leading-relaxed">
                      {req}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="shrink-0 text-center p-8 pt-4">
              <p className="text-xs text-muted-foreground mb-6 italic">
                * Temos vagas para ampla concorrência e público prioritário.
              </p>
              <Button size="lg" className="w-full" onClick={onClose}>
                ESTOU DE ACORDO, QUERO CONTINUAR
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
