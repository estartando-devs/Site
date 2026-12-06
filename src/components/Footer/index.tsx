import Link from 'next/link';
import { Logo } from '../Logo';
import { PLATFORM_URL } from '../Navbar';
import { CONTACT_EMAIL } from '../Support';
import { Typography } from '../Typography';
import { SocialShareButtons } from './SocialShareButtons';

export const Footer = () => {
  return (
    <footer className="w-full bg-surface-deep border-t border-border-subtle pt-24 pb-12 overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[300px] bg-brand-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-20 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16">
          <div className="space-y-8 max-w-[400px]">
            <Link
              href="/"
              className="focus-ring inline-block rounded-xl transition-transform motion-safe:hover:scale-105"
            >
              <Logo width={80} height={116} />
            </Link>
            <Typography variant="body2" className="text-muted-foreground">
              Transformando o mundo através da tecnologia. Um projeto social
              dedicado a formar novos desenvolvedores e designers.
            </Typography>
            <SocialShareButtons />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-24 w-full lg:w-auto">
            <div className="space-y-6">
              <h4 className="eyebrow text-brand-ink">Início</h4>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#what-we-teach"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    O que ensinamos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#apoie"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    Apoie o projeto
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#resultado"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    Resultados
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="eyebrow text-brand-ink">Acesso</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href={PLATFORM_URL}
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    Área do aluno
                  </a>
                </li>
                <li>
                  <Link
                    href="/inscricao"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    Inscrições
                  </Link>
                </li>
                <li>
                  <Link
                    href="/perguntas-frequentes"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/politicas-de-privacidade"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                  >
                    Privacidade
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="eyebrow text-brand-ink">Social</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="https://instagram.com/estartandodevs"
                    target="_blank"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/company/estartando-devs"
                    target="_blank"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/estartando-devs"
                    target="_blank"
                    className="focus-ring rounded-sm text-muted-foreground hover:text-foreground text-sm font-bold transition-colors"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-border-subtle">
          <Typography variant="body3" className="text-muted-foreground text-xs">
            {`© ${new Date().getFullYear()} Estartando Devs • Todos os direitos reservados.`}
          </Typography>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="focus-ring rounded-sm text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
};
