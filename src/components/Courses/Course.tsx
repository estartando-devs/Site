import { Cpu, Globe, LucideIcon, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { Typography } from '..';
import { Course as ICourse } from '../../mocks';
import { Badge } from '../ui';

type PropsCourse = {
  courseData: ICourse;
  acordionTitle?: string;
  withAnimation?: boolean;
  className?: string;
};

const iconMapping: Record<string, LucideIcon> = {
  frontend: Globe,
  backend: Terminal,
  design: Cpu,
};

export const Course = ({
  courseData,
  withAnimation = true,
  className = '',
}: PropsCourse) => {
  const courseKey = courseData.title.toLowerCase().includes('front')
    ? 'frontend'
    : courseData.title.toLowerCase().includes('back')
    ? 'backend'
    : 'design';
  const Icon = iconMapping[courseKey];

  return (
    <motion.section
      initial={withAnimation ? { opacity: 0, y: 16 } : {}}
      whileInView={withAnimation ? { opacity: 1, y: 0 } : {}}
      viewport={{ once: true }}
      className={`w-full max-w-6xl mx-auto px-6 mt-8 first:mt-0 ${className}`}
    >
      <div className="group relative p-8 md:p-10 rounded-3xl bg-surface-container border border-border-subtle hover:border-brand-teal/20 transition-colors overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-brand-teal/5 rounded-full blur-3xl group-hover:bg-brand-teal/10 transition-colors" />

        <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start relative z-10">
          <div className="size-20 rounded-2xl bg-foreground/5 border border-border-subtle flex items-center justify-center shrink-0">
            <Icon className="size-10 text-brand-ink" aria-hidden="true" />
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="size-2 rounded-full bg-brand-teal motion-safe:animate-pulse" />
                <span className="eyebrow text-brand-ink">
                  Formação Completa
                </span>
              </div>
              <Typography variant="h2" className="text-foreground">
                {courseData.title}
              </Typography>
            </div>

            <Typography
              variant="body1"
              className="text-muted-foreground max-w-[800px]"
            >
              {courseData.coursePresentation}
            </Typography>

            <div className="flex flex-wrap gap-3">
              {courseData.courseModules.slice(0, 5).map((module) => (
                <Badge key={module} className="px-4 py-2">
                  {module}
                </Badge>
              ))}
              {courseData.courseModules.length > 5 && (
                <Badge className="px-4 py-2">
                  + {courseData.courseModules.length - 5} módulos
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
