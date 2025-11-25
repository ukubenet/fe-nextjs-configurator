'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Typography, CircularProgress, Box } from '@mui/material';

export default function RunRedirectPage({ 
  params 
}: { 
  params: Promise<{ appName: string }> 
}) {
  const router = useRouter();

  useEffect(() => {
    const redirect = async () => {
      const resolvedParams = await params;
      const executorUrl = `http://localhost:3002/apps/${resolvedParams.appName}/run`;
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
          This functionality has moved to the Executor application.
        </Typography>
      </Box>
    </Container>
  );
}
