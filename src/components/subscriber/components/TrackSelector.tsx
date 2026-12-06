import { Compass } from 'lucide-react';

type Track = {
  label: string;
  value: string;
  description: string;
  icon: typeof Compass;
};

type Props = {
  tracks: Track[];
  selectedTrack: string | null;
  setSelectedTrack: (v: string | null) => void;
  disabledTracks?: string[];
};

export const TrackSelector = ({
  tracks,
  selectedTrack,
  setSelectedTrack,
  disabledTracks = [],
}: Props) => {
  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-base sm:text-lg font-semibold text-brand-ink mb-2">
        Qual trilha você quer seguir?
      </span>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {tracks.map((track) => {
          const isSelected = selectedTrack === track.value;
          const isDisabled = disabledTracks.includes(track.value);
          const Icon = track.icon;

          return (
            <button
              key={track.value}
              type="button"
              disabled={isDisabled}
              className={`focus-ring flex flex-col items-start gap-4 p-6 rounded-3xl border transition-all duration-300 text-left group
                ${
                  isDisabled
                    ? 'bg-surface-variant/10 border-border-subtle text-muted-foreground cursor-not-allowed opacity-50'
                    : isSelected
                    ? 'bg-brand-teal/10 border-brand-teal/50 text-foreground shadow-glow'
                    : 'bg-surface-variant/30 border-border-subtle text-muted-foreground hover:bg-foreground/5 hover:border-border-subtle hover:text-foreground'
                }
              `}
              onClick={() => !isDisabled && setSelectedTrack(track.value)}
            >
              <div
                className={`p-3 rounded-2xl transition-colors ${
                  isDisabled
                    ? 'bg-foreground/5 text-muted-foreground'
                    : isSelected
                    ? 'bg-brand-teal text-surface-dark'
                    : 'bg-foreground/5 text-muted-foreground group-hover:text-foreground'
                }`}
              >
                <Icon size={24} />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-xl">{track.label}</h3>
                <p className="text-sm leading-relaxed opacity-70">
                  {track.description}
                </p>
              </div>
              <div
                className={`mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
                  isDisabled
                    ? 'text-muted-foreground'
                    : isSelected
                    ? 'text-brand-ink'
                    : 'text-muted-foreground group-hover:text-foreground'
                }`}
              >
                {isDisabled
                  ? 'Inscrições Encerradas'
                  : isSelected
                  ? 'Trilha Selecionada'
                  : 'Selecionar Trilha'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
