/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Check, Star } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Badge, buttonClasses } from '../ui';

const modalities = [
  {
    badge: 'Inscrições encerradas',
    title: 'Estartando',
    bg: '/estartando.png',
    accent: 'brand-teal',
    description:
      'Seu primeiro passo no mundo da tecnologia começa aqui! Nesse módulo, você aprende do zero, com aulas gravadas e ao vivo pra ganhar confiança.',
    list: [
      'Aulas gravadas para você rever quando quiser',
      'Mentoria pra te guiar em cada etapa',
      'Acesso à comunidade no Discord',
      'Aulas de Soft Skills',
    ],
    button: {
      text: 'Encerrado',
      disabled: true,
      href: '/',
    },
  },
  {
    badge: 'Inscrições encerradas',
    title: 'Impulso',
    bg: '/impulso.png',
    accent: 'brand-purple',
    isPremium: true,
    description:
      'Hora de acelerar! Além de tudo do módulo inicial, aqui você participa de aulas ao vivo por 4 meses com conteúdo avançado e projetos práticos.',
    list: [
      'Mentoria contínua personalizada',
      'Projetos práticos reais (Hands-on)',
      'Aulas ao vivo exclusivas',
      'Direcionamento de carreira',
    ],
    button: {
      text: 'Encerrado',
      disabled: true,
      href: '/inscricao',
    },
  },
];

export const Modalities = () => {
  return (
    <section
      id="modalidades"
      className="w-full bg-surface-deep py-24 md:py-32 relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1200px] h-[600px] bg-brand-teal/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-16 md:gap-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight leading-tight text-foreground">
            Escolha sua <span className="text-gradient-brand">Jornada</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[700px] mx-auto">
            Duas modalidades pensadas para diferentes momentos da sua carreira.
            Do zero ao profissional.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 w-full">
          {modalities.map((modality, idx) => (
            <motion.div
              key={modality.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className={`group flex flex-col max-w-[440px] w-full glass-panel rounded-3xl overflow-hidden transition-colors duration-300 shadow-card relative ${
                modality.isPremium
                  ? 'border-brand-purple/20 hover:border-brand-purple/50'
                  : 'hover:border-brand-teal/50'
              }`}
            >
              {modality.isPremium && (
                <Badge
                  variant="brand"
                  className="absolute top-6 right-6 z-20 border-brand-purple/30 bg-brand-purple/20 text-brand-purple-ink"
                >
                  <Star className="size-3 fill-current" aria-hidden="true" />{' '}
                  Destaque
                </Badge>
              )}

              <div className="h-[300px] w-full relative overflow-hidden">
                <img
                  src={modality.bg}
                  alt={modality.title}
                  className="w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container/90 via-surface-container/40 to-transparent" />

                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                  <div className="space-y-1">
                    <div
                      className={`eyebrow ${
                        modality.accent === 'brand-teal'
                          ? 'text-brand-ink'
                          : 'text-brand-purple-ink'
                      }`}
                    >
                      {modality.badge}
                    </div>
                    <h3 className="font-display font-bold text-4xl md:text-5xl leading-none tracking-tight text-foreground">
                      {modality.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-10 pt-4 flex flex-col gap-8 flex-1">
                <p className="text-base text-muted-foreground leading-relaxed min-h-[84px]">
                  {modality.description}
                </p>

                <div className="space-y-4">
                  <p className="eyebrow text-muted-foreground">
                    O que está incluso:
                  </p>
                  <ul className="space-y-4">
                    {modality.list.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 group/item">
                        <div
                          className={`mt-0.5 p-0.5 rounded-full bg-foreground/5 border border-border-subtle ${
                            modality.accent === 'brand-teal'
                              ? 'group-hover/item:text-brand-ink'
                              : 'group-hover/item:text-brand-purple-ink'
                          } transition-colors`}
                        >
                          <Check className="size-3.5" aria-hidden="true" />
                        </div>
                        <span className="text-foreground/90 text-sm font-semibold leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-4">
                  {(() => {
                    const btnClass = buttonClasses({
                      variant: modality.button.disabled
                        ? 'secondary'
                        : 'default',
                      size: 'lg',
                      className: `group/btn w-full font-display ${
                        modality.button.disabled
                          ? 'text-muted-foreground opacity-60 cursor-not-allowed'
                          : modality.accent === 'brand-purple'
                          ? 'bg-brand-purple text-white shadow-glow-purple hover:bg-brand-purple/90'
                          : ''
                      }`,
                    });
                    const inner = (
                      <>
                        {modality.button.text}
                        {!modality.button.disabled && (
                          <ArrowRight
                            className="size-5 motion-safe:group-hover/btn:translate-x-1 transition-transform"
                            aria-hidden="true"
                          />
                        )}
                      </>
                    );
                    if (modality.button.disabled) {
                      return (
                        <span aria-disabled="true" className={btnClass}>
                          {inner}
                        </span>
                      );
                    }
                    const isExternal = modality.button.href.startsWith('http');
                    return isExternal ? (
                      <a
                        href={modality.button.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={btnClass}
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link href={modality.button.href} className={btnClass}>
                        {inner}
                      </Link>
                    );
                  })()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
