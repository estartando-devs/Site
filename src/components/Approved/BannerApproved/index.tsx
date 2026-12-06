import { Megaphone } from 'lucide-react';
import { motion } from 'motion/react';
import { Typography } from '../../Typography';

export const BannerApproved = () => (
  <motion.div
    initial={{ y: -48 }}
    animate={{ y: 0 }}
    className="w-full bg-brand-purple py-4 px-6 flex justify-center items-center relative z-[100]"
  >
    <div className="flex items-center gap-4 text-white">
      <div className="p-2 bg-white/20 rounded-xl hidden md:block">
        <Megaphone className="size-5 text-white" aria-hidden="true" />
      </div>
      <Typography
        variant="body3"
        className="font-bold uppercase tracking-wider text-center md:text-left"
      >
        A lista final de aprovados já está disponível!
      </Typography>
      <a
        href="#resultado"
        className="focus-ring eyebrow bg-white text-brand-purple-strong px-4 py-1.5 rounded-full hover:bg-white/90 transition-colors shadow-card"
      >
        Ver Resultado
      </a>
    </div>
  </motion.div>
);
