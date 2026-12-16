'use client';

import { Box, Button, Typography } from '@mui/material';
import { useTranslations } from '../../contexts/LanguageContext';

/** Error screen shared by the route error page and the ErrorBoundary. */
export function ErrorFallback({ onReset }: { onReset: () => void }) {
  const t = useTranslations();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        p: 4,
        textAlign: 'center',
        gap: 3,
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>
        {t.errorPage.title}
      </Typography>
      <Typography variant="body1" color="text.secondary">
        {t.errorPage.description}
      </Typography>
      <Button variant="contained" onClick={onReset} size="large">
        {t.errorPage.retry}
      </Button>
    </Box>
  );
}
