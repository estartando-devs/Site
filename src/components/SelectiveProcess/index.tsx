import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { ScheduleSectionProps } from '../../mocks/Schedule.mock';
import { Typography } from '../Typography';

export const SelectiveProcess = ({
  title,
  stagesList,
  schedule,
}: ScheduleSectionProps) => {
  return (
    <section
      id="processo-seletivo"
      className="w-full bg-surface-dark py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-24">
        {/* Stages Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Typography
              variant="h2"
              className="text-foreground pr-8 [&>span]:text-brand-ink"
              dangerouslySetInnerHTML={{ __html: title }}
            />
            <div className="w-24 h-1.5 bg-gradient-brand rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            {stagesList.map(({ key, stage }, idx) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-6 md:p-8 rounded-3xl bg-surface-container border border-border-subtle hover:border-brand-teal/30 transition-colors shadow-card relative overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand-teal/5 rounded-full blur-2xl group-hover:bg-brand-teal/10 transition-colors" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="size-10 md:size-12 rounded-xl bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center shrink-0">
                      <span className="font-display font-bold text-brand-ink text-base md:text-xl">
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-brand-ink transition-colors">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="eyebrow text-muted-foreground">
              Cronograma do Processo
            </h3>
            <div className="h-px flex-1 bg-border-subtle hidden md:block mx-10" />
            <div className="flex items-center gap-2 text-brand-ink text-xs font-bold">
              <Clock className="size-4" aria-hidden="true" /> CICLO 2026 —
              IMPULSO
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {schedule.map((item, idx) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`relative p-8 rounded-3xl border flex flex-col gap-6 transition-colors duration-300 ${
                  !item.disable
                    ? 'bg-brand-teal/10 border-brand-teal/30 shadow-glow'
                    : 'bg-foreground/[0.03] border-border-subtle'
                }`}
              >
                {!item.disable && (
                  <div className="eyebrow absolute -top-3 left-8 bg-brand-teal text-surface-dark px-3 py-1 rounded-full motion-safe:animate-bounce">
                    Agora
                  </div>
                )}

                <div
                  className={`size-10 rounded-xl flex items-center justify-center border transition-colors ${
                    !item.disable
                      ? 'bg-brand-teal border-brand-teal text-surface-dark'
                      : 'bg-foreground/5 border-border-subtle text-muted-foreground'
                  }`}
                >
                  {!item.disable ? (
                    <CheckCircle2 className="size-5" aria-hidden="true" />
                  ) : (
                    <Circle className="size-5" aria-hidden="true" />
                  )}
                </div>

                <div className="space-y-2">
                  <h4
                    className={`font-display font-semibold text-lg leading-tight ${
                      !item.disable
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p
                    className={`text-sm font-bold ${
                      !item.disable ? 'text-brand-ink' : 'text-muted-foreground'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
