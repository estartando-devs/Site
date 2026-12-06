import { Github, Instagram, Linkedin, LucideIcon } from 'lucide-react';
import { useMemo } from 'react';

type SocialLink = {
  iconProps: {
    className?: string;
    size?: number;
  };
  title: string;
  href: string;
  icon: LucideIcon;
};

export const useSocialButtons = () => {
  const socialLinks: Array<SocialLink> = useMemo(
    () => [
      {
        iconProps: {
          size: 20,
          className: 'text-foreground',
        },
        title: 'Seguir nosso perfil no instagram.',
        href: 'https://www.instagram.com/estartandodevs/',
        icon: Instagram,
      },
      {
        iconProps: {
          size: 20,
          className: 'text-foreground',
        },
        title: 'Acessar página no linkedin.',
        href: 'https://br.linkedin.com/company/estartando-devs',
        icon: Linkedin,
      },
      {
        iconProps: {
          size: 20,
          className: 'text-foreground',
        },
        title: 'Acessar repositório no github.',
        href: 'https://github.com/estartando-devs',
        icon: Github,
      },
    ],
    [],
  );

  return {
    socialLinks,
  };
};
