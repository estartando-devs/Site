import { Eye, EyeOff, Search, Trophy, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { ObjectCourseType } from '.';
import { Typography } from '..';

type PropsCourse = {
  approvedCourse: ObjectCourseType;
  acordionTitle?: string;
  withAnimation?: boolean;
};

const colorMapping = {
  green_dark: {
    bg: 'bg-brand-teal/10',
    border: 'border-brand-teal/20',
    text: 'text-brand-ink',
    badge: 'bg-brand-teal',
    iconBg: 'bg-brand-teal/20',
  },
  blue_dark: {
    bg: 'bg-info/10',
    border: 'border-info/20',
    text: 'text-info',
    badge: 'bg-info',
    iconBg: 'bg-info/20',
  },
  purple: {
    bg: 'bg-brand-purple/10',
    border: 'border-brand-purple/20',
    text: 'text-brand-purple-ink',
    badge: 'bg-brand-purple',
    iconBg: 'bg-brand-purple/20',
  },
};

export const ApprovedCourses = ({
  approvedCourse,
  withAnimation = true,
}: PropsCourse) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const style = colorMapping[approvedCourse.color] || colorMapping.green_dark;

  const filteredStudents = useMemo(() => {
    return approvedCourse.students.filter((student) =>
      student.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [approvedCourse.students, searchTerm]);

  return (
    <motion.div
      initial={withAnimation ? { opacity: 0, y: 20 } : {}}
      whileInView={withAnimation ? { opacity: 1, y: 0 } : {}}
      viewport={{ once: true }}
      className={`w-full group rounded-3xl border ${style.border} ${style.bg} backdrop-blur-xl transition-colors duration-300 overflow-hidden mb-8 shadow-card`}
    >
      {/* Header Info */}
      <div className="p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
        <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
          <div
            className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl ${style.iconBg} border ${style.border} flex items-center justify-center shrink-0`}
          >
            <Trophy className={`w-6 h-6 md:w-8 md:h-8 ${style.text}`} />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <span className={`eyebrow ${style.text}`}>Aprovados 2026</span>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-foreground/20" />
              <div className="flex items-center gap-1.5 text-muted-foreground eyebrow">
                <Users className="w-3 h-3" /> {approvedCourse.students.length}{' '}
              </div>
            </div>
            <Typography variant="h3" className="text-foreground">
              {approvedCourse.course}
            </Typography>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-3.5 rounded-xl font-bold text-xs md:text-sm uppercase tracking-widest transition-colors focus-ring ${
            isOpen
              ? 'bg-foreground/10 text-foreground border border-border-subtle'
              : `${style.badge} text-surface-dark shadow-card`
          }`}
        >
          {isOpen ? (
            <>
              Fechar Lista <EyeOff className="w-4 h-4" />
            </>
          ) : (
            <>
              Ver Aprovados <Eye className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border-subtle bg-sunken"
          >
            <div className="p-8 md:p-10 space-y-8">
              {/* Search Bar */}
              <div className="relative group max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-brand-ink transition-colors" />
                <input
                  type="text"
                  placeholder="Buscar seu nome na lista..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-sunken border border-border-subtle rounded-xl py-3.5 pl-11 pr-4 text-foreground text-sm focus:outline-none focus:border-brand-teal/50 focus:ring-4 focus:ring-brand-teal/10 transition-all placeholder:text-muted-foreground"
                />
              </div>

              {/* Names Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-4">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((name, index) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.01 }}
                      className="flex items-center gap-3 group/name"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${style.badge} opacity-40 group-hover/name:opacity-100 transition-opacity`}
                      />
                      <span className="text-muted-foreground font-medium text-sm md:text-base group-hover/name:text-foreground transition-colors">
                        {name}
                      </span>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-10 text-center space-y-2">
                    <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs">
                      Nenhum nome encontrado
                    </p>
                    <button
                      onClick={() => setSearchTerm('')}
                      className="focus-ring rounded-sm text-brand-ink text-sm font-bold hover:underline"
                    >
                      Limpar busca
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
