import React from 'react';

import { X, XCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '../ui';

interface ErrorModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export const ErrorModal: React.FC<ErrorModalProps> = ({
  open,
  onClose,
  title,
  message,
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
            <div className="absolute top-0 left-0 w-full h-1 bg-danger-solid" />

            <button
              onClick={onClose}
              aria-label="Fechar"
              className="focus-ring absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground hover:bg-foreground/5 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 rounded-2xl bg-danger/10 flex items-center justify-center text-danger border border-danger/20 shadow-card">
                <XCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold font-display">{title}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {message}
                </p>
              </div>

              <div className="w-full pt-4">
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={onClose}
                >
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
