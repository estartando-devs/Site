import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { reasonSchema } from '../schemas/reasonSchema';
import { useReasonStore } from '../store/reasonStore';

export const ReasonForm = () => {
  const [error, setError] = useState('');
  const { reason, setReason } = useReasonStore();

  const validate = (value: string) => {
    const result = reasonSchema.safeParse({ reason: value });
    setError(result.success ? '' : result.error.errors[0]?.message || '');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center text-center gap-2 mb-4">
        <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-brand-ink border border-brand-teal/20 mb-2">
          <MessageCircle className="w-7 h-7" />
        </div>
        <span className="text-lg font-bold text-foreground">Sua Motivação</span>
        <p className="text-sm text-muted-foreground max-w-md">
          Por que você quer estudar com a gente? Conta um pouco dos seus sonhos!
          (Mínimo 50 caracteres)
        </p>
      </div>

      <div className="space-y-2">
        <textarea
          className="w-full bg-sunken border border-border-subtle rounded-xl px-4 py-3.5 text-foreground text-sm focus:outline-none focus:border-brand-teal/50 focus:ring-4 focus:ring-brand-teal/10 transition-all placeholder:text-muted-foreground resize-none min-h-[200px]"
          placeholder="Fale sobre sua motivação para participar do curso"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          onBlur={(e) => validate(e.target.value)}
          required
        />
        {error && (
          <span className="text-danger text-xs font-semibold pl-1">
            {error}
          </span>
        )}
      </div>
    </div>
  );
};
