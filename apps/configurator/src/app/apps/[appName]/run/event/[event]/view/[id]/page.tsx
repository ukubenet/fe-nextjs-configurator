'use client';

import { useEffect } from 'react';
import { Container, Typography, CircularProgress, Box } from '@mui/material';

interface EventViewPageProps {
    params: Promise<{
      appName: string
      event: string
      id: string
    }>
  }

export default function EventViewRedirectPage({ params }: EventViewPageProps) {
  useEffect(() => {
    const redirect = async () => {
      const { appName, event, id } = await params;
      const executorUrl = `http://localhost:3002/apps/${appName}/run/event/${event}/view/${id}`;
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
          Event viewing functionality has moved to the Executor application.
        </Typography>
      </Box>
    </Container>
  );
}
