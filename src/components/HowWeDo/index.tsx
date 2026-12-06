import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { StudentCharacteristicsCard } from '..';
import { HowWeDoSectionProps } from '../../mocks';
import { Typography } from '../Typography';

export const HowWeDo = ({
  title,
  description,
  characteristicsList,
}: HowWeDoSectionProps) => (
  <section
    id="como-fazemos"
    className="w-full bg-surface-dark py-24 md:py-32 relative overflow-hidden"
  >
    {/* Decorative background */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,var(--color-brand-teal)_0%,transparent_50%)] opacity-5 pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-20 items-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-10"
      >
        <div className="space-y-4">
          <div className="eyebrow flex items-center gap-2 text-brand-ink">
            <Sparkles className="size-4" aria-hidden="true" /> Metodologia
            Própria
          </div>
          <Typography
            variant="h2"
            className="text-foreground [&>span]:text-brand-ink"
            dangerouslySetInnerHTML={{ __html: title }}
          />
        </div>

        <Typography
          variant="body1"
          className="text-muted-foreground [&>strong]:text-foreground [&>strong]:font-bold [&>br]:mb-4"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <div className="glass-panel p-8 rounded-3xl">
          <p className="text-foreground/90 font-medium italic">
            &quot;Nosso foco é formar não apenas técnicos, mas{' '}
            <span className="text-brand-ink font-bold">
              profissionais completos
            </span>{' '}
            para o mercado.&quot;
          </p>
        </div>
      </motion.div>

      <motion.aside
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex flex-col gap-6 w-full"
      >
        <div className="eyebrow text-muted-foreground mb-4 text-center lg:text-left">
          Pilares do Aprendizado
        </div>
        <div className="flex flex-col gap-6 relative">
          {/* Timeline line connecting chips */}
          <div className="absolute left-6 lg:left-1/2 top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-brand-teal/20 to-transparent hidden sm:block" />

          {characteristicsList.map((char, index) => (
            <motion.div
              key={char.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-full flex"
            >
              <StudentCharacteristicsCard
                index={index}
                description={char.description}
              />
            </motion.div>
          ))}
        </div>
      </motion.aside>
    </div>
  </section>
);
