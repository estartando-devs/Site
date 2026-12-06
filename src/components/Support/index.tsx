import { Briefcase, HandCoins, Mail, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Typography } from '../Typography';
import { buttonClasses } from '../ui';

export const CONTACT_EMAIL = 'estartandodevs@gmail.com';

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  'Quero apoiar o Estartando Devs',
)}`;

const ways = [
  {
    icon: HandCoins,
    title: 'Patrocínio',
    text: 'Ajude a manter as turmas gratuitas: infraestrutura, ferramentas e equipamentos para quem está começando.',
  },
  {
    icon: Users,
    title: 'Mentoria e voluntariado',
    text: 'Profissionais do seu time compartilhando experiência em aulas, mentorias e revisões de projetos.',
  },
  {
    icon: Briefcase,
    title: 'Contratação',
    text: 'Conheça talentos formados no programa para vagas de estágio e júnior na sua empresa.',
  },
];

export const Support = () => (
  <section
    id="apoie"
    className="relative w-full bg-surface-deep py-24 md:py-32 overflow-hidden border-t border-border-subtle"
  >
    <div
      aria-hidden="true"
      className="absolute -top-40 left-1/2 -translate-x-1/2 w-[48rem] h-[24rem] bg-brand-teal/10 rounded-full blur-[120px] pointer-events-none"
    />

    <div className="relative max-w-6xl mx-auto px-6 flex flex-col gap-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col gap-4 max-w-2xl"
      >
        <p className="eyebrow text-brand-ink">Para empresas e apoiadores</p>
        <Typography variant="h2" className="text-foreground">
          Invista em quem está{' '}
          <span className="text-gradient-brand">começando</span>
        </Typography>
        <Typography variant="body1" className="text-muted-foreground">
          Cada turma do Estartando Devs é feita com o apoio de pessoas e
          empresas que acreditam na tecnologia como caminho de transformação
          social. Existem várias formas de participar.
        </Typography>
      </motion.div>

      <ul className="grid gap-4 md:grid-cols-3">
        {ways.map(({ icon: Icon, title, text }, i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-surface-container p-6 md:p-8 shadow-card"
          >
            <span className="size-11 rounded-xl bg-brand-teal/10 border border-brand-teal/20 text-brand-ink flex items-center justify-center">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="font-display font-semibold text-lg text-foreground">
              {title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">{text}</p>
          </motion.li>
        ))}
      </ul>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl border border-brand-teal/20 bg-brand-teal/5 p-8 md:p-10"
      >
        <div className="flex flex-col gap-2">
          <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground">
            Vamos conversar?
          </h3>
          <p className="text-muted-foreground">
            Conte como você ou sua empresa quer participar. Respondemos por
            e-mail.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a href={mailto} className={buttonClasses({ size: 'lg' })}>
            <Mail aria-hidden="true" />
            Quero apoiar
          </a>
          <a
            href="https://linkedin.com/company/estartando-devs"
            target="_blank"
            rel="noreferrer"
            className={buttonClasses({ variant: 'outline', size: 'lg' })}
          >
            LinkedIn
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);
