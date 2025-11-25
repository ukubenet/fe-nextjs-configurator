import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  Platform,
  StatusBar,
} from 'react-native';

interface Configuration {
  id: string;
  name: string;
  version: string;
  appName: string;
  components: Array<{
    id: string;
    type: string;
    name: string;
    props: any;
  }>;
  routes: Array<{
    path: string;
    component: string;
    title: string;
  }>;
}

export default function HomeScreen() {
  const [config, setConfig] = useState<Configuration | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadConfiguration();
  }, []);

  const loadConfiguration = async () => {
    try {
      // Mock configuration - in a real app, this would come from an API
      const mockConfig: Configuration = {
        id: 'sample-config',
        name: 'Sample Configuration',
        version: '1.0.0',
        appName: 'SampleApp',
        components: [
          {
            id: '1',
            type: 'catalog',
            name: 'Sample Catalog',
            props: {
              title: 'Sample Catalog',
              description: 'This is a sample catalog component'
            }
          }
        ],
        routes: [
          {
            path: '/',
            component: 'home',
            title: 'Home'
          }
        ]
      };
      
      setConfig(mockConfig);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load configuration');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading configuration...</Text>
        <StatusBar barStyle="default" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorMessage}>{error}</Text>
        </View>
        <StatusBar barStyle="default" />
      </View>
    );
  }

  if (!config) {
    return (
      <View style={styles.container}>
        <View style={styles.warningContainer}>
          <Text style={styles.warningTitle}>No Configuration</Text>
          <Text style={styles.warningMessage}>
            No configuration found to execute.
          </Text>
        </View>
        <StatusBar barStyle="default" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>UKube Executor</Text>
        <Text style={styles.subtitle}>Cross-platform runtime for executing configurations</Text>
        <Text style={styles.platform}>Platform: {Platform.OS}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Executing: {config.name}</Text>
        
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Configuration ID</Text>
            <Text style={styles.infoValue}>{config.id}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>{config.version}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>App Name</Text>
            <Text style={styles.infoValue}>{config.appName}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Components</Text>
            <Text style={styles.infoValue}>{config.components.length}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Components</Text>
        {config.components.map((component) => (
          <View key={component.id} style={styles.componentCard}>
            <View style={styles.componentHeader}>
              <Text style={styles.componentName}>{component.name}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{component.type}</Text>
              </View>
            </View>
            <Text style={styles.componentProps}>
              {JSON.stringify(component.props, null, 2)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoCardTitle}>Development Mode</Text>
        <Text style={styles.infoCardMessage}>
          This is the executor application running in development mode.
          In production, this would dynamically render components based on the configuration.
        </Text>
      </View>

      <StatusBar barStyle="default" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  contentContainer: {
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 4,
  },
  platform: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  infoItem: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: '#111827',
  },
  componentCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  componentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  componentName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  badge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1D4ED8',
  },
  componentProps: {
    fontSize: 12,
    color: '#6B7280',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  errorContainer: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
    margin: 16,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#991B1B',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: '#B91C1C',
  },
  warningContainer: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FED7AA',
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
    margin: 16,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#92400E',
    marginBottom: 8,
  },
  warningMessage: {
    fontSize: 14,
    color: '#B45309',
  },
  infoCard: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
    marginTop: 8,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E40AF',
    marginBottom: 8,
  },
  infoCardMessage: {
    fontSize: 14,
    color: '#1D4ED8',
    lineHeight: 20,
  },
});