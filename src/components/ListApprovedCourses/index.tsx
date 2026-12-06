import { ArrowRight, Calendar, MessageSquare, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Typography } from '../Typography';
import { ApprovedCourses } from './ApprovedCourses';

export type ObjectCourseType = {
  color: 'green_dark' | 'blue_dark' | 'purple';
  course: string;
  students: string[];
};

export type ApprovedListCourseType = {
  approvedListCourse: Array<ObjectCourseType>;
};

export const ListApprovedCourses = ({
  approvedListCourse,
}: ApprovedListCourseType) => (
  <section
    id="resultado"
    className="w-full bg-surface-dark py-24 md:py-32 relative overflow-hidden"
  >
    {/* Decorative background orbs */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-teal/5 rounded-full blur-[120px] pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 relative z-10">
      {/* Celebration Header */}
      <div className="flex flex-col items-center text-center gap-6 mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="size-20 rounded-full bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center shadow-glow mb-4"
        >
          <Sparkles className="w-10 h-10 text-brand-ink" />
        </motion.div>

        <div className="space-y-4">
          <Typography variant="h2" className="text-foreground">
            Parabéns aos <span className="text-gradient-brand">Aprovados</span>!
          </Typography>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[700px] mx-auto">
            Confira abaixo a lista oficial dos candidatos aprovados do Ciclo
            2026.
          </p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="flex flex-col gap-4">
        {approvedListCourse?.map((objectCourse: ObjectCourseType) => (
          <ApprovedCourses
            key={objectCourse?.course}
            approvedCourse={objectCourse}
          />
        ))}
      </div>

      {/* Next Steps Guide */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-24 p-8 md:p-16 rounded-3xl glass-panel relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-12 text-foreground/5 rotate-12 pointer-events-none hidden md:block">
          <Calendar className="w-48 h-48" />
        </div>

        <div className="relative z-10 flex flex-col gap-12">
          <div className="space-y-4">
            <div className="eyebrow text-brand-purple-ink">Próximos Passos</div>
            <Typography variant="h2" className="text-foreground">
              O que acontece{' '}
              <span className="text-brand-purple-ink underline underline-offset-8">
                agora
              </span>
              ?
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: MessageSquare,
                title: 'Convocação',
                desc: 'Fique de olho no seu e-mail e WhatsApp. Nosso time entrará em contato para agendar o horário da sua entrevista.',
              },
              {
                icon: Calendar,
                title: 'Entrevistas',
                desc: 'As conversas serão online e individuais. Prepare-se para contar um pouco mais sobre sua história e motivação.',
              },
              {
                icon: ArrowRight,
                title: 'Resultado Final',
                desc: 'Após as entrevistas, divulgaremos a lista final dos alunos matriculados para iniciar as aulas em Maio.',
              },
            ].map((step) => (
              <div key={step.title} className="space-y-4 group">
                <div className="w-12 h-12 rounded-xl bg-foreground/5 border border-border-subtle flex items-center justify-center group-hover:bg-brand-purple/10 group-hover:border-brand-purple/20 transition-all">
                  <step.icon className="w-6 h-6 text-brand-purple-ink" />
                </div>
                <h4 className="font-display font-semibold text-lg text-foreground">
                  {step.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center gap-6">
            <p className="text-muted-foreground text-sm font-bold italic">
              Ficou com alguma dúvida?
            </p>
            <Link
              href="/perguntas-frequentes"
              className="focus-ring rounded-sm text-brand-ink font-bold uppercase tracking-widest text-xs hover:underline"
            >
              Acesse o FAQ do Processo Seletivo
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);
