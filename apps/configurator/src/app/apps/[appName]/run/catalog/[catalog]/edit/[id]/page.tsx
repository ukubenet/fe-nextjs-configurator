'use client';

import { useEffect } from 'react';
import { Container, Typography, CircularProgress, Box } from '@mui/material';

export default function CatalogEditRedirectPage({ 
  params,
}: { 
  params: Promise<{ catalog: string, appName: string, id: string }> 
}) {
  useEffect(() => {
    const redirect = async () => {
      const { catalog, appName, id } = await params;
      const executorUrl = `http://localhost:3002/apps/${appName}/run/catalog/${catalog}/edit/${id}`;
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
          Catalog editing functionality has moved to the Executor application.
        </Typography>
      </Box>
    </Container>
  );
}