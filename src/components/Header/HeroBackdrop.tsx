import { motion, useReducedMotion } from 'motion/react';

/*
 * Fundo do hero desenhado a partir do logo: grade de hexagonos (a geometria
 * isometrica do simbolo) e o proprio simbolo em grande escala.
 * Paths do simbolo: public/logoCard.svg (viewBox 0 0 44 64).
 */

const MARK_OUTER = [
  'M4 36.7235H0V23.817L22.1333 11.7089L40 21.422V2.1289L44 0V36.7235H39.8667V25.9459L22.1333 16.2328L4 26.2121V36.7235Z',
  'M4 39.6507H0V52.0249L22.1333 64L44 52.0249V39.6507H40V49.763L21.8667 59.4761L4 49.6299V39.6507Z',
];

const MARK_INNER = [
  'M22 21.0229L8 28.5824V36.7235H12.0444V30.9084L22 25.5468L27.5 28.5824L17.9667 33.9613L21.8667 36.142L36 28.5824L22 21.0229Z',
  'M12.0444 39.6507H8V47.3556L22 55.0852L36 47.368L32 44.8843L22 50.2952L12.0444 44.8843V39.6507Z',
];

const HexGrid = () => (
  <svg
    className="absolute inset-0 size-full text-foreground/[0.07] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent)]"
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="hero-hex"
        width="55.43"
        height="96"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M27.71 0 55.43 16v32L27.71 64 0 48V16Zm0 64v32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#hero-hex)" />
  </svg>
);

const BrandMark = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 44 64"
      aria-hidden="true"
      className="absolute right-[max(1.5rem,calc((100vw-72rem)/2))] top-[22%] h-[52%] max-h-[480px] hidden xl:block drop-shadow-[0_0_60px_color-mix(in_srgb,var(--color-brand-teal)_35%,transparent)]"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={
        reduceMotion
          ? { opacity: 1, scale: 1 }
          : { opacity: 1, scale: 1, y: [0, -10, 0] }
      }
      transition={{
        opacity: { duration: 1 },
        scale: { duration: 1 },
        y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      <defs>
        <linearGradient
          id="hero-mark"
          x1="0"
          y1="0"
          x2="44"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--color-brand-teal)" />
          <stop offset="100%" stopColor="var(--color-brand-purple)" />
        </linearGradient>
      </defs>
      {MARK_OUTER.map((d) => (
        <path key={d} d={d} fill="url(#hero-mark)" fillOpacity="0.8" />
      ))}
      {MARK_INNER.map((d) => (
        <path key={d} d={d} fill="var(--color-foreground)" fillOpacity="0.18" />
      ))}
    </motion.svg>
  );
};

export const HeroBackdrop = () => (
  <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
    <HexGrid />
    <div className="absolute top-1/4 -left-24 size-[28rem] bg-brand-teal/15 rounded-full blur-[120px]" />
    <div className="absolute top-1/3 right-0 size-[32rem] bg-brand-purple/15 rounded-full blur-[140px]" />
    <BrandMark />
    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-surface-dark" />
  </div>
);
