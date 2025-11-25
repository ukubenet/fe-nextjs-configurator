'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Typography, Button, Box, Paper, Alert } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ViewListIcon from '@mui/icons-material/ViewList';

export default function CatalogRuntimePage() {
  const params = useParams();
  const { appName, catalog } = params as { appName: string; catalog: string };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Link href={`/apps/${appName}/run`} style={{ textDecoration: 'none' }}>
        <Button 
          startIcon={<ArrowBackIcon />} 
          sx={{ mb: 4 }}
        >
          Back to App Runtime
        </Button>
      </Link>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <ViewListIcon color="primary" fontSize="large" />
        <Typography variant="h4">
          Catalog: {decodeURIComponent(catalog)}
        </Typography>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="h6">Executor App - Catalog Runtime</Typography>
        <Typography>
          This catalog is now running in the Executor application. The redirect from the Configurator worked successfully!
        </Typography>
      </Alert>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Runtime Features (To Be Implemented):
        </Typography>
        <ul>
          <li>Display catalog entities</li>
          <li>Create new catalog entries</li>
          <li>Edit existing entries</li>
          <li>Delete entries</li>
          <li>Search and filter functionality</li>
          <li>Real-time updates</li>
        </ul>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          <strong>App:</strong> {appName} • <strong>Catalog:</strong> {catalog}
        </Typography>
      </Paper>

      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
        <Button 
          variant="contained" 
          color="primary"
          disabled
        >
          Create New Entry (Coming Soon)
        </Button>
        <Button 
          variant="outlined"
          component={Link}
          href={`http://localhost:3000/apps/${appName}/config`}
        >
          Configure Catalog
        </Button>
      </Box>
    </Container>
  );
}