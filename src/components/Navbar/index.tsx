import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Logo } from '../Logo';
import { buttonClasses, cn } from '../ui';

export const PLATFORM_URL = 'https://app.estartandodevs.com.br';

const links = [
  { href: '#what-we-teach', label: 'O que ensinamos' },
  { href: '#modalidades', label: 'Modalidades' },
  { href: '#como-fazemos', label: 'Como fazemos' },
  { href: '#processo-seletivo', label: 'Processo seletivo' },
  { href: '#apoie', label: 'Apoie' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-brand',
        solid
          ? 'bg-surface-dark/85 backdrop-blur-xl border-b border-border-subtle'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <nav
        aria-label="Principal"
        className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6"
      >
        <Link
          href="/"
          className="focus-ring rounded-lg flex items-center gap-3 shrink-0"
          aria-label="Estartando Devs, início"
        >
          <Logo width={22} height={32} />
          <span className="font-display font-bold text-foreground hidden sm:inline">
            Estartando Devs
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="focus-ring rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={PLATFORM_URL}
            className={buttonClasses({
              variant: 'ghost',
              size: 'sm',
              className: 'hidden sm:inline-flex',
            })}
          >
            Área do aluno
          </a>
          <Link href="/inscricao" className={buttonClasses({ size: 'sm' })}>
            Inscrição
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className={buttonClasses({
              variant: 'ghost',
              size: 'icon',
              className: 'lg:hidden',
            })}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open ? (
        <ul
          id="menu-mobile"
          className="lg:hidden max-w-6xl mx-auto px-6 pb-6 flex flex-col gap-1"
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring block rounded-xl px-3 py-3 text-base font-semibold text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="sm:hidden">
            <a
              href={PLATFORM_URL}
              className="focus-ring block rounded-xl px-3 py-3 text-base font-semibold text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
            >
              Área do aluno
            </a>
          </li>
        </ul>
      ) : null}
    </header>
  );
};
