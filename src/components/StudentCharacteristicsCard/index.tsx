import { HeartHandshake, Repeat, ShieldCheck, Target, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Typography } from '../Typography';

type PropsCard = {
  description: string;
  index: number;
};

const iconMapping = [Target, ShieldCheck, Zap, HeartHandshake, Repeat];

export const StudentCharacteristicsCard = ({
  description,
  index,
}: PropsCard) => {
  const Icon = iconMapping[index % iconMapping.length];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="relative w-full p-6 rounded-2xl glass-panel flex items-center gap-5 group transition-colors hover:border-brand-teal/30 shadow-card"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

      <div className="relative size-12 rounded-xl bg-foreground/5 border border-border-subtle flex items-center justify-center shrink-0 group-hover:bg-brand-teal/10 group-hover:border-brand-teal/20 transition-colors">
        <Icon className="size-6 text-brand-ink" aria-hidden="true" />
      </div>

      <Typography
        variant="body3"
        className="relative font-bold text-foreground/90 leading-snug group-hover:text-foreground transition-colors"
      >
        {description}
      </Typography>

      {/* Decorative accent */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 w-1 h-8 rounded-full bg-brand-teal/20 group-hover:bg-brand-teal transition-colors ${
          index % 2 === 0 ? '-left-[2px]' : '-right-[2px]'
        }`}
      />
    </motion.div>
  );
};
