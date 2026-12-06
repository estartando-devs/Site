import React from 'react';

import { CheckCircle2, Mail, MessageSquare, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Button, buttonClasses } from '../ui';

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  onClose,
}) => {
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
            className="bg-surface-container border border-border-subtle text-foreground rounded-3xl shadow-card max-w-md w-full p-8 relative z-10 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-teal to-brand-purple" />

            <button
              onClick={onClose}
              aria-label="Fechar"
              className="focus-ring absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground hover:bg-foreground/5 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-brand-ink border border-brand-teal/20 shadow-glow">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold font-display">
                  Inscrição Confirmada!
                </h2>
                <p className="text-muted-foreground">
                  Recebemos seus dados com sucesso. Agora é só aguardar o
                  contato da nossa equipe.
                </p>
              </div>

              <div className="w-full space-y-3">
                <div className="flex items-center gap-4 p-4 bg-sunken rounded-2xl border border-border-subtle">
                  <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center text-brand-purple-ink">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      E-mail de Confirmação
                    </p>
                    <p className="text-sm text-foreground/90 font-medium">
                      Verifique sua caixa de entrada e spam.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-sunken rounded-2xl border border-border-subtle">
                  <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center text-info">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      Canal no Discord
                    </p>
                    <p className="text-sm text-foreground/90 font-medium">
                      Fique por dentro das novidades.
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full grid grid-cols-1 gap-3 pt-4">
                <a
                  href="https://discord.gg/dPwaMwWxRJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ className: 'w-full' })}
                >
                  <MessageSquare size={18} /> Entrar no Discord
                </a>
                <Button variant="secondary" onClick={onClose}>
                  Fechar
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
