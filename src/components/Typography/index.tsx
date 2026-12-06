import { ElementType, HTMLAttributes, PropsWithChildren } from 'react';

type TypographyProps = {
  variant?: 'h1' | 'h2' | 'h3' | 'body1' | 'body2' | 'body3';
  color?: string;
  weight?: string;
  lineHeight?: string;
  fontSize?: string;
  as?: keyof JSX.IntrinsicElements;
} & HTMLAttributes<HTMLHeadingElement>;

/** Escala do guia (docs/brand.md): mobile -> desktop. */
const variantMapping = {
  // Hero (so Site)
  h1: 'font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.05]',
  // Titulo de secao
  h2: 'font-display font-bold text-3xl md:text-5xl tracking-tight leading-tight',
  // Titulo de pagina
  h3: 'font-display font-bold text-2xl md:text-3xl leading-snug',
  // Texto de destaque
  body1: 'font-sans text-lg md:text-xl leading-relaxed',
  // Texto
  body2: 'font-sans text-base leading-relaxed',
  // Apoio
  body3: 'font-sans text-sm leading-relaxed',
};

const tagMapping = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  body1: 'p',
  body2: 'p',
  body3: 'p',
};

export const Typography = ({
  variant = 'body1',
  color,
  weight,
  lineHeight,
  fontSize,
  children,
  as,
  className = '',
  style,
  ...props
}: PropsWithChildren<TypographyProps>) => {
  const Component = (as || tagMapping[variant] || 'p') as ElementType;

  const combinedStyle = {
    color,
    fontWeight: weight,
    lineHeight,
    fontSize,
    ...style,
  };

  return (
    <Component
      style={combinedStyle}
      className={`${variantMapping[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};
