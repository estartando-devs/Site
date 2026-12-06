import { motion } from 'motion/react';
import Image from 'next/legacy/image';
import Link from 'next/link';
import { Typography } from '../Typography';
import { buttonClasses } from '../ui';

export const Subscribe = () => (
  <motion.section
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="w-full max-w-6xl mx-auto px-6 py-24 md:py-32 flex flex-col md:flex-row items-center justify-center gap-12"
  >
    <div className="hidden lg:block">
      <Image
        src="/images/inscricao-check"
        width={294}
        height={364}
        alt="Inscrição check"
        title="Inscrição check"
      />
    </div>

    <div className="flex flex-col items-center justify-center gap-6 text-center">
      <Typography variant="h2" className="text-foreground">
        Inscreva-se (Impulso)
      </Typography>
      <Link
        href="/inscricao"
        className={buttonClasses({
          size: 'lg',
          className: 'w-full max-w-[242px]',
        })}
      >
        Faça parte!
      </Link>
    </div>

    <div className="hidden lg:block">
      <Image
        src="/images/inscricao-calendar"
        width={294}
        height={364}
        objectFit="contain"
        alt="Calendário inscrição"
        title="Calendário inscrição"
      />
    </div>
  </motion.section>
);
