import { ChevronDown, ShieldCheck, ThumbsDown, ThumbsUp } from 'lucide-react';
import { KNOWN_FROM_OPTIONS, type KnownFrom } from '../store/sourceStore';

type Props = {
  acceptedPolicy: boolean;
  availability: boolean | null;
  enquadramentoRendaPrioritaria: boolean | null;
  setAcceptedPolicy: (v: boolean) => void;
  setAvailability: (v: boolean) => void;
  setEnquadramentoRendaPrioritaria: (v: boolean) => void;
  knownFrom: KnownFrom | '';
  setKnownFrom: (v: KnownFrom | '') => void;
};

const KNOWN_FROM_LABELS: Record<KnownFrom, string> = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  discord: 'Discord',
  google: 'Google',
  indicacao: 'Indicação de amigo',
  evento: 'Evento/comunidade',
  outro: 'Outro',
};

export const ConfirmationStep = ({
  availability,
  setAvailability,
  enquadramentoRendaPrioritaria,
  setEnquadramentoRendaPrioritaria,
  acceptedPolicy,
  setAcceptedPolicy,
  knownFrom,
  setKnownFrom,
}: Props) => (
  <div className="space-y-10">
    <div className="text-center space-y-2">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-brand-purple/10 border border-brand-purple/20 mb-2">
        <ShieldCheck className="w-3.5 h-3.5 text-brand-purple-ink" />
        <span className="eyebrow text-brand-purple-ink">Confirmação Final</span>
      </div>
      <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
        Quase lá!
      </h2>
      <p className="text-muted-foreground text-sm">
        Confirme as informações abaixo para finalizar sua inscrição.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Availability */}
      <div className="space-y-4">
        <label className="eyebrow text-muted-foreground block">
          Disponibilidade (Ter e Qui, 19:30 às 21:30)
        </label>
        <div className="flex gap-4">
          <button
            type="button"
            className={`flex-1 flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300
              ${
                availability === true
                  ? 'bg-brand-teal/10 border-brand-teal/50 text-brand-ink'
                  : 'bg-sunken border-border-subtle text-muted-foreground hover:bg-foreground/5'
              }`}
            onClick={() => setAvailability(true)}
          >
            <ThumbsUp size={24} className="mb-2" />
            <span className="font-bold text-sm">Sim</span>
          </button>
          <button
            type="button"
            className={`flex-1 flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300
              ${
                availability === false
                  ? 'bg-danger/10 border-danger/50 text-danger'
                  : 'bg-sunken border-border-subtle text-muted-foreground hover:bg-foreground/5'
              }`}
            onClick={() => setAvailability(false)}
          >
            <ThumbsDown size={24} className="mb-2" />
            <span className="font-bold text-sm">Não</span>
          </button>
        </div>
      </div>

      {/* Income Priority */}
      <div className="space-y-4">
        <label className="eyebrow text-muted-foreground block leading-relaxed">
          Candidato com renda familiar bruta per capita igual ou inferior a R$
          810,50?
          <span className="block mt-1 normal-case font-medium text-[10px]">
            (A soma de todos os rendimentos da família, dividida pelo número de
            moradores da residência, não pode ultrapassar R$ 810,50.)
          </span>
        </label>
        <div className="flex gap-4">
          <button
            type="button"
            className={`flex-1 flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300
              ${
                enquadramentoRendaPrioritaria === true
                  ? 'bg-brand-purple/10 border-brand-purple/50 text-brand-purple-ink'
                  : 'bg-sunken border-border-subtle text-muted-foreground hover:bg-foreground/5'
              }`}
            onClick={() => setEnquadramentoRendaPrioritaria(true)}
          >
            <span className="font-bold text-sm">Sim, me enquadro</span>
          </button>
          <button
            type="button"
            className={`flex-1 flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300
              ${
                enquadramentoRendaPrioritaria === false
                  ? 'bg-foreground/10 border-foreground/20 text-muted-foreground'
                  : 'bg-sunken border-border-subtle text-muted-foreground hover:bg-foreground/5'
              }`}
            onClick={() => setEnquadramentoRendaPrioritaria(false)}
          >
            <span className="font-bold text-sm">Não me enquadro</span>
          </button>
        </div>
      </div>

      {/* How did you hear about us */}
      <div className="space-y-4 md:col-span-2">
        <label className="eyebrow text-muted-foreground block">
          Como você conheceu a EstartandoDevs?
        </label>
        <div className="relative group">
          <select
            className="w-full bg-sunken border border-border-subtle rounded-xl py-3.5 pl-4 pr-12 text-foreground text-sm appearance-none focus:outline-none focus:border-brand-teal/50 focus:ring-4 focus:ring-brand-teal/10 transition-all cursor-pointer"
            value={knownFrom}
            onChange={(e) => setKnownFrom(e.target.value as KnownFrom | '')}
          >
            <option value="" className="bg-surface-dark">
              Selecione uma opção
            </option>
            {KNOWN_FROM_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-surface-dark">
                {KNOWN_FROM_LABELS[option]}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-brand-ink transition-all pointer-events-none" />
        </div>
      </div>
    </div>

    <div className="bg-sunken border border-border-subtle rounded-2xl p-6 flex items-start gap-4">
      <input
        id="privacy"
        type="checkbox"
        checked={acceptedPolicy}
        onChange={(e) => setAcceptedPolicy(e.target.checked)}
        className="mt-1 w-5 h-5 rounded border-border-subtle bg-sunken text-brand-ink focus:ring-brand-teal/20 accent-brand-teal"
      />
      <label
        htmlFor="privacy"
        className="text-sm text-muted-foreground leading-relaxed cursor-pointer select-none"
      >
        Eu li e concordo com as{' '}
        <a
          href="https://docs.google.com/document/d/1xspDTj_BXuU599g0MP0jrSIknat15wEARxGGYWWZsPo/edit"
          target="_blank"
          rel="noreferrer"
          className="text-brand-ink hover:underline font-bold"
        >
          Políticas de Privacidade
        </a>
        . Candidatos fora do perfil de vulnerabilidade socioeconômica concorrem
        em vagas de ampla concorrência.
      </label>
    </div>
  </div>
);
