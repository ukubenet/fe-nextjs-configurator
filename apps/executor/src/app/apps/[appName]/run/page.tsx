'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Typography, Card, CardContent, Grid, Button, Box, Chip } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ViewListIcon from '@mui/icons-material/ViewList';
import EventIcon from '@mui/icons-material/Event';
import { App } from '@ukube/shared';
import { API_ENDPOINTS, fetchApi } from '@ukube/shared';

export default function AppRunPage() {
  const params = useParams();
  const appName = params.appName as string;
  const [app, setApp] = useState<App | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAppData();
  }, [appName]);

  const loadAppData = async () => {
    try {
      const apiUrl = `${API_ENDPOINTS.APP_RUN}${appName}`;
      console.log('Attempting to fetch from:', apiUrl);
      
      const response = await fetchApi(apiUrl);
      console.log('Fetch successful, response status:', response.status);
      
      const appData: App = await response.json();
      console.log('App data received:', appData);
      setApp(appData);
    } catch (err) {
      console.error('API fetch failed:', err);
      if (err instanceof TypeError && err.message.includes('fetch')) {
        setError('Network error: Cannot connect to API server. Check if CORS is enabled or if the API server is accessible.');
      } else {
        setError(err instanceof Error ? err.message : 'Failed to load app data');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center">
          <Typography>Loading app runtime...</Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography color="error">Error: {error}</Typography>
      </Container>
    );
  }

  if (!app) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography>App not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PlayArrowIcon color="primary" fontSize="large" />
          {app.AppName} Runtime
        </Typography>
        <Chip label="Executor Mode" color="primary" variant="outlined" />
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
          Runtime environment for executing configured applications
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Catalogs Section */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <ViewListIcon color="primary" />
                <Typography variant="h5">Catalogs</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Data catalogs available for runtime interaction
              </Typography>
              
              {app.Catalogs && app.Catalogs.length > 0 ? (
                <Grid container spacing={2}>
                  {app.Catalogs.map((catalog) => (
                    <Grid item xs={12} sm={6} key={catalog}>
                      <Button
                        component={Link}
                        href={`/apps/${appName}/run/catalog/${encodeURIComponent(catalog)}`}
                        variant="outlined"
                        fullWidth
                        sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                      >
                        {catalog}
                      </Button>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No catalogs configured
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Events Section */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <EventIcon color="primary" />
                <Typography variant="h5">Events</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Event types available for runtime processing
              </Typography>
              
              {app.Events && app.Events.length > 0 ? (
                <Grid container spacing={2}>
                  {app.Events.map((event) => (
                    <Grid item xs={12} sm={6} key={event}>
                      <Button
                        component={Link}
                        href={`/apps/${appName}/run/event/${encodeURIComponent(event)}`}
                        variant="outlined"
                        fullWidth
                        sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                      >
                        {event}
                      </Button>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No events configured
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Quick Actions
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            component={Link}
            href={`http://localhost:3000/apps/${appName}/config`}
            variant="outlined"
            color="secondary"
          >
            Configure App
          </Button>
        </Box>
      </Box>

      <Box sx={{ mt: 4, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
        <Typography variant="body2" color="info.contrastText">
          <strong>Executor App:</strong> This is the runtime environment where configured applications are executed. 
          Use the Configurator (port 3000) to modify app structure and metadata.
        </Typography>
      </Box>
    </Container>
  );
}