'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Typography, Button, Box, Paper, Alert } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EventIcon from '@mui/icons-material/Event';

export default function EventRuntimePage() {
  const params = useParams();
  const { appName, event } = params as { appName: string; event: string };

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
        <EventIcon color="primary" fontSize="large" />
        <Typography variant="h4">
          Event: {decodeURIComponent(event)}
        </Typography>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="h6">Executor App - Event Runtime</Typography>
        <Typography>
          This event is now running in the Executor application. The redirect from the Configurator worked successfully!
        </Typography>
      </Alert>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Runtime Features (To Be Implemented):
        </Typography>
        <ul>
          <li>Display event entities</li>
          <li>Create new events</li>
          <li>Edit existing events</li>
          <li>View event details</li>
          <li>Close/reopen events</li>
          <li>Event workflow management</li>
        </ul>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          <strong>App:</strong> {appName} • <strong>Event:</strong> {event}
        </Typography>
      </Paper>

      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
        <Button 
          variant="contained" 
          color="primary"
          disabled
        >
          Create New Event (Coming Soon)
        </Button>
        <Button 
          variant="outlined"
          component={Link}
          href={`http://localhost:3000/apps/${appName}/config`}
        >
          Configure Event
        </Button>
      </Box>
    </Container>
  );
}