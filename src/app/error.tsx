'use client';

import { useEffect } from 'react';
import { Container } from '@mui/material';
import { ErrorFallback } from '../components/ErrorBoundary/ErrorFallback';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container maxWidth="sm">
      <ErrorFallback onReset={reset} />
    </Container>
  );
}
