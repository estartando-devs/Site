import { ArrowRight, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { ourResultsMock } from '../../mocks';
import { Typography } from '../Typography';
import { Badge, buttonClasses } from '../ui';
import { HeroBackdrop } from './HeroBackdrop';

const formatStat = (value: string) => {
  const n = parseInt(value.replace(/\D/g, ''), 10);
  return `${value.startsWith('+') ? '+' : ''}${n.toLocaleString('pt-BR')}`;
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
});

export const Header = () => (
  <header className="relative w-full overflow-hidden">
    <HeroBackdrop />

    <div className="relative z-10 max-w-6xl mx-auto px-6 pt-36 pb-16 md:pt-44 md:pb-20 flex flex-col min-h-[92vh] justify-between gap-16">
      <div className="flex flex-col items-start gap-6 max-w-3xl">
        <motion.div {...fadeUp(0)}>
          <Badge variant="brand" className="px-3 py-1 backdrop-blur-md">
            Projeto social · Cursos gratuitos
          </Badge>
        </motion.div>

        <motion.div {...fadeUp(0.1)}>
          <Typography variant="h1" className="text-foreground">
            Formação em tecnologia para{' '}
            <span className="text-gradient-brand">transformar vidas</span>
          </Typography>
        </motion.div>

        <motion.div {...fadeUp(0.2)}>
          <Typography
            variant="body1"
            className="text-muted-foreground max-w-2xl"
          >
            O Estartando Devs prepara pessoas para o mercado de tecnologia com
            aulas, mentoria e prática em projetos reais. Acreditamos na
            tecnologia como ferramenta de{' '}
            <strong className="text-foreground font-semibold">
              transformação social
            </strong>
            .
          </Typography>
        </motion.div>

        <motion.div
          {...fadeUp(0.3)}
          className="mt-2 flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
        >
          <a
            href="#modalidades"
            className={buttonClasses({
              size: 'lg',
              className: 'group w-full sm:w-auto',
            })}
          >
            Quero estudar
            <ArrowRight
              className="motion-safe:group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </a>
          <a
            href="#apoie"
            className={buttonClasses({
              variant: 'outline',
              size: 'lg',
              className: 'w-full sm:w-auto backdrop-blur-md',
            })}
          >
            <HeartHandshake aria-hidden="true" />
            Quero apoiar
          </a>
        </motion.div>
      </div>

      {/* Impacto */}
      <motion.dl
        id="resultado"
        {...fadeUp(0.45)}
        className="grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-border-subtle glass-panel overflow-hidden"
      >
        {ourResultsMock.map((item, i) => (
          <div
            key={item.title}
            className={[
              'flex flex-col gap-1 p-6 md:p-8',
              i % 2 === 1 ? 'border-l border-border-subtle' : '',
              i >= 2 ? 'border-t md:border-t-0 border-border-subtle' : '',
              i === 2 ? 'md:border-l' : '',
            ].join(' ')}
          >
            <dt className="eyebrow text-muted-foreground order-2">
              {item.title}
            </dt>
            <dd className="font-display font-bold text-3xl md:text-5xl tracking-tight text-foreground order-1">
              {formatStat(item.value)}
            </dd>
          </div>
        ))}
      </motion.dl>
    </div>
  </header>
);
