import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '..';
import { Typography } from '../Typography';

export type Question = {
  question: string;
  answer: string;
  key: string;
};

export type CommonQuestionsProps = {
  title: string;
  questions: Array<Question>;
};

const formatAnswer = (answer: string) => {
  return answer.split('\n').map((line, index) => {
    if (line.trim() === '') return <br key={index} />;
    if (line.trim().startsWith('•')) {
      return (
        <span key={index} className="block ml-4">
          {line}
        </span>
      );
    }
    return (
      <span key={index}>
        {line}
        <br />
      </span>
    );
  });
};

export const CommonQuestions = ({ title, questions }: CommonQuestionsProps) => {
  return (
    <section className="min-h-screen bg-surface-dark flex flex-col items-center px-6 py-16 md:py-24">
      <div className="w-full max-w-[800px] flex flex-col md:flex-row items-center gap-8 mb-12 text-left">
        <Link
          href="/"
          className="focus-ring flex items-center rounded-xl no-underline shrink-0"
        >
          <Logo width={48} height={68} priority quality={30} />
        </Link>
        <Typography
          variant="h2"
          as="h1"
          className="text-foreground [&>span]:text-brand-ink"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>

      <div className="w-full max-w-[800px] flex flex-col rounded-2xl border border-border-subtle bg-surface-container overflow-hidden">
        {questions.map(({ key, question, answer }, idx) => (
          <details
            key={key}
            className="group border-b border-border-subtle last:border-b-0"
          >
            <summary className="focus-ring flex items-center justify-between gap-4 px-6 py-6 cursor-pointer list-none hover:bg-brand-teal/5 transition-colors [&::-webkit-details-marker]:hidden">
              <div className="flex items-center gap-4 md:gap-6 flex-1">
                <span className="text-brand-ink font-bold text-lg min-w-[2.2rem] text-right">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h2 className="font-display font-semibold text-lg md:text-xl text-foreground text-left flex-1">
                  {question}
                </h2>
              </div>
              <ChevronDown
                className="size-6 shrink-0 text-brand-ink group-open:rotate-180 transition-transform motion-reduce:transition-none"
                aria-hidden="true"
              />
            </summary>
            <div className="px-6 pb-8 pl-[4.7rem] md:pl-[5.2rem]">
              <Typography variant="body2" className="text-foreground/90">
                {formatAnswer(answer)}
              </Typography>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};
