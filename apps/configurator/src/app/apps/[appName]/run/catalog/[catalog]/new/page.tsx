'use client';

import { useEffect } from 'react';
import { Container, Typography, CircularProgress, Box } from '@mui/material';

export default function CatalogNewRedirectPage({ 
  params,
}: { 
  params: Promise<{ catalog: string, appName: string }> 
}) {
  useEffect(() => {
    const redirect = async () => {
      const { catalog, appName } = await params;
      const executorUrl = `http://localhost:3002/apps/${appName}/run/catalog/${catalog}/new`;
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
          Catalog creation functionality has moved to the Executor application.
        </Typography>
      </Box>
    </Container>
  );
}