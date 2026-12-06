import { animate, motion, useReducedMotion } from 'motion/react';
import Image from 'next/legacy/image';
import { useEffect, useRef } from 'react';
import { ourResultsMock } from '../../mocks';
import { Typography } from '../Typography';

const Counter = ({ value }: { value: string }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const numericValue = parseInt(value.replace(/\D/g, ''));
  const suffix = value.replace(/\d/g, '');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    if (reduceMotion) {
      node.textContent = numericValue.toLocaleString();
      return;
    }

    const controls = animate(0, numericValue, {
      duration: 2,
      onUpdate(val) {
        node.textContent = Math.round(val).toLocaleString();
      },
    });

    return () => controls.stop();
  }, [numericValue, reduceMotion]);

  return (
    <span className="flex items-baseline justify-center">
      {suffix.includes('+') && <span className="text-[0.7em] mr-1">+</span>}
      <span ref={nodeRef}>0</span>
    </span>
  );
};

export const OurResultsIcon = ({
  image,
  title,
  value,
}: {
  image: string;
  title: string;
  value: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex flex-col items-center text-center group w-full"
  >
    <div className="size-24 rounded-3xl bg-foreground/5 border border-border-subtle flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-brand-teal/10 group-hover:border-brand-teal/20 motion-safe:group-hover:-translate-y-1 group-hover:shadow-glow">
      <div className="relative size-12">
        <Image
          src={`icons/${image}`}
          layout="fill"
          objectFit="contain"
          alt={title}
        />
      </div>
    </div>

    <div className="space-y-2">
      <h3 className="font-display font-bold text-5xl md:text-6xl leading-none tracking-tight text-foreground">
        <Counter value={value} />
      </h3>
      <Typography
        variant="body3"
        className="eyebrow text-muted-foreground group-hover:text-brand-ink transition-colors"
      >
        {title}
      </Typography>
    </div>
  </motion.div>
);

const OurResults = () => (
  <section
    id="resultado"
    className="relative w-full py-24 md:py-32 bg-surface-deep overflow-hidden border-y border-border-subtle"
  >
    {/* Background Image */}
    <div className="absolute inset-0 z-0">
      <Image
        src="/nossos-resultados-bg.webp"
        layout="fill"
        objectFit="cover"
        alt="Nossos Resultados Background"
        className="opacity-20 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-surface-deep via-transparent to-surface-deep" />
    </div>

    <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col gap-20 md:gap-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 border border-brand-teal/20 text-brand-ink">
            <div className="size-1.5 rounded-full bg-brand-teal motion-safe:animate-pulse" />
            Impacto Real
          </div>
          <Typography variant="h2" className="text-foreground">
            Nossos <span className="text-gradient-brand">Resultados</span>
          </Typography>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-muted-foreground max-w-[440px] text-lg md:text-xl leading-relaxed italic border-l-2 border-brand-teal/20 pl-6"
        >
          A tecnologia é o meio, a transformação social é o nosso objetivo
          final. Confira nossos números de impacto.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
        {ourResultsMock?.map((item, index) => (
          <OurResultsIcon key={index} {...item} />
        ))}
      </div>
    </div>
  </section>
);

export { OurResults };
