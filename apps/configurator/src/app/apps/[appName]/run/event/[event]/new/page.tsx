'use client';

import { useEffect } from 'react';
import { Container, Typography, CircularProgress, Box } from '@mui/material';

interface NewEventPageProps {
    params: Promise<{
      appName: string
      event: string
    }>
  }

export default function EventNewRedirectPage({ params }: NewEventPageProps) {
  useEffect(() => {
    const redirect = async () => {
      const { appName, event } = await params;
      const executorUrl = `http://localhost:3002/apps/${appName}/run/event/${event}/new`;
      window.location.href = executorUrl;
    };
    redirect();
  }, [params]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
        <CircularProgress />
        <Typography variant="h6">
          Redirecting to Executor App...
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Event creation functionality has moved to the Executor application.
        </Typography>
      </Box>
    </Container>
  );
}
