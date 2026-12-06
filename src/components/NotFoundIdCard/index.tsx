import { AlertCircle } from 'lucide-react';
import Router from 'next/router';
import { Typography } from '../Typography';
import { Button } from '../ui';

export const NotFoundIdCard = () => {
  const { push } = Router;

  return (
    <main className="mt-20 w-screen h-full flex flex-col items-center justify-center text-center gap-6 px-6">
      <AlertCircle className="text-warning size-32" aria-hidden="true" />
      <Typography variant="h3" as="h1" className="text-foreground">
        Oops! Página não encontrada.
      </Typography>
      <Button size="lg" onClick={() => push('/id-card')}>
        Voltar
      </Button>
    </main>
  );
};
