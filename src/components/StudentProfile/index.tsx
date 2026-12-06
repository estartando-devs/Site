import {
  Briefcase,
  ChevronRight,
  Globe,
  Heart,
  Swords,
  UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { studentSectionProfile } from '../../mocks/DescriptionProfile.mock';
import { Typography } from '../Typography';

const profileRequirements = [
  {
    icon: Heart,
    text: 'Pessoas em situação de <strong>vulnerabilidade social e econômica</strong>. Priorizamos quem enfrenta maiores barreiras no acesso à educação.',
  },
  {
    icon: Swords,
    text: 'Pessoas <strong>dedicadas</strong> e que gostem de desafios constantes.',
  },
  {
    icon: UserCheck,
    text: 'Pessoas <strong>responsáveis</strong>, determinadas e comprometidas com o aprendizado.',
  },
  {
    icon: Globe,
    text: 'Pessoas de <strong>qualquer lugar do mundo</strong> com acesso à internet e vontade de crescer.',
  },
  {
    icon: Briefcase,
    text: 'Interessados em ingressar no <strong>mercado de trabalho</strong> na área de tecnologia.',
  },
];

export const StudentProfile = ({ title }: studentSectionProfile) => (
  <section className="relative w-full py-24 md:py-32 bg-surface-deep overflow-hidden">
    {/* Background Image Layer */}
    <div className="absolute inset-0 z-0 opacity-20 grayscale pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-r from-surface-deep via-surface-deep/80 to-transparent z-10" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/perfil-aluno-bg.webp"
        alt=""
        className="w-full h-full object-cover object-right"
      />
    </div>

    <div className="relative z-10 max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-20">
        {/* Left Column: Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <div className="eyebrow text-brand-purple-ink mb-4">Público Alvo</div>
          <Typography
            variant="h2"
            className="text-foreground [&>strong]:text-brand-ink [&>br]:hidden md:[&>br]:block"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <div className="mt-10 p-6 rounded-2xl bg-brand-purple/5 border border-brand-purple/10 flex items-center gap-4">
            <div className="size-12 rounded-full bg-brand-purple/20 flex items-center justify-center shrink-0">
              <ChevronRight
                className="text-brand-purple-ink size-6"
                aria-hidden="true"
              />
            </div>
            <p className="text-muted-foreground font-medium italic">
              Buscamos talentos escondidos pela falta de oportunidade. Nosso
              processo é focado no{' '}
              <span className="text-brand-purple-ink font-bold">
                potencial humano
              </span>
              .
            </p>
          </div>
        </motion.div>

        {/* Right Column: Grid of Requirements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {profileRequirements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`p-8 rounded-3xl border transition-colors duration-300 shadow-card flex flex-col gap-6 ${
                idx === 0
                  ? 'sm:col-span-2 bg-brand-teal/10 border-brand-teal/20'
                  : 'bg-surface-container border-border-subtle hover:border-brand-teal/20'
              }`}
            >
              <div
                className={`size-14 rounded-2xl flex items-center justify-center border ${
                  idx === 0
                    ? 'bg-brand-teal/20 border-brand-teal/30 text-brand-ink'
                    : 'bg-foreground/5 border-border-subtle text-muted-foreground'
                }`}
              >
                <item.icon className="size-7" aria-hidden="true" />
              </div>
              <p
                className={`text-base md:text-lg leading-relaxed ${
                  idx === 0 ? 'text-foreground' : 'text-foreground/90'
                } [&>strong]:text-brand-ink`}
              >
                <span dangerouslySetInnerHTML={{ __html: item.text }} />
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
