import { BookOpen, Code2, Users } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/legacy/image';
import { WhatWeTeachProps } from '../../mocks/WhatWeTeach.mock';
import { Typography } from '../Typography';

export const WhatWeTeach = ({ title, description }: WhatWeTeachProps) => (
  <section
    id="what-we-teach"
    className="w-full bg-surface-dark py-24 md:py-32 overflow-hidden"
  >
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_500px] gap-16 lg:gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-10"
      >
        <div className="space-y-6">
          <Typography
            variant="h2"
            className="text-foreground [&>span]:text-brand-ink"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <div className="w-20 h-1.5 bg-gradient-brand rounded-full" />
        </div>

        <Typography
          variant="body1"
          className="text-muted-foreground max-w-[600px] [&>span]:text-foreground [&>span]:font-bold"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          {[
            { icon: Code2, label: 'Tecnologia' },
            { icon: BookOpen, label: 'Mentoria' },
            { icon: Users, label: 'Comunidade' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 p-4 rounded-2xl bg-surface-container border border-border-subtle shadow-card"
            >
              <item.icon className="size-5 text-brand-ink" aria-hidden="true" />
              <span className="eyebrow text-foreground/90">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative group"
      >
        <div className="absolute -inset-4 bg-gradient-to-tr from-brand-teal/20 to-brand-purple/20 rounded-3xl blur-2xl group-hover:opacity-100 transition-opacity duration-500 opacity-50" />
        <div className="relative rounded-3xl overflow-hidden border border-border-subtle shadow-card">
          <Image
            src="images/ensinando"
            width={503}
            height={407}
            layout="responsive"
            alt="Ensino prático no Estartando Devs"
            className="grayscale group-hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </motion.div>
    </div>
  </section>
);
