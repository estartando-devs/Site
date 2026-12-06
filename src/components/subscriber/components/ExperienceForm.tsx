import { Briefcase } from 'lucide-react';
import { useState } from 'react';
import { experienceSchema } from '../schemas/experienceSchema';
import { useExperienceStore } from '../store/experienceStore';

export const ExperienceForm = () => {
  const [error, setError] = useState('');
  const { experience, setExperience } = useExperienceStore();

  const validate = (value: string) => {
    const result = experienceSchema.safeParse({ experience: value });
    setError(result.success ? '' : result.error.errors[0]?.message || '');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center text-center gap-2 mb-4">
        <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple-ink border border-brand-purple/20 mb-2">
          <Briefcase className="w-7 h-7" />
        </div>
        <span className="text-lg font-bold text-foreground">
          Sua Experiência
        </span>
        <p className="text-sm text-muted-foreground max-w-md">
          Você tem alguma experiência na área do curso escolhido? Conta pra
          gente! (Mínimo 50 caracteres)
        </p>
      </div>

      <div className="space-y-2">
        <textarea
          className="w-full bg-sunken border border-border-subtle rounded-xl px-4 py-3.5 text-foreground text-sm focus:outline-none focus:border-brand-teal/50 focus:ring-4 focus:ring-brand-teal/10 transition-all placeholder:text-muted-foreground resize-none min-h-[200px]"
          placeholder="Conte um pouco sobre sua experiência (ou diga que está começando agora)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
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
