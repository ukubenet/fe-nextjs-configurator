import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RouteProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import type { RootStackParamList } from '../../App';

type AppRunScreenNavigationProp = StackNavigationProp<RootStackParamList, 'AppRun'>;
type AppRunScreenRouteProp = RouteProp<RootStackParamList, 'AppRun'>;

interface App {
  AppName: string;
  Catalogs?: string[];
  Events?: string[];
}

export default function AppRunScreen() {
  const navigation = useNavigation<AppRunScreenNavigationProp>();
  const route = useRoute<AppRunScreenRouteProp>();
  const { appName } = route.params;
  
  const [app, setApp] = useState<App | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAppData();
  }, [appName]);

  const loadAppData = async () => {
    try {
      // Mock app data - in a real app, this would come from an API
      const mockApp: App = {
        AppName: appName,
        Catalogs: ['User Catalog', 'Product Catalog', 'Order Catalog'],
        Events: ['User Created', 'Order Placed', 'Product Updated'],
      };
      
      setApp(mockApp);
    } catch (err) {
      console.error('API fetch failed:', err);
      setError(err instanceof Error ? err.message : 'Failed to load app data');
    } finally {
      setLoading(false);
    }
  };

  const navigateToCatalog = (catalogName: string) => {
    navigation.navigate('Catalog', { appName, catalogName });
  };

  const navigateToEvent = (eventName: string) => {
    navigation.navigate('Event', { appName, eventName });
  };

  const openConfigurator = () => {
    if (Platform.OS === 'web') {
      // On web, open in new tab
      window.open(`http://localhost:3000/apps/${appName}/config`, '_blank');
    } else {
      // On mobile, you might want to open a WebView or deep link
      console.log('Would open configurator for:', appName);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading app runtime...</Text>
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
      </View>
    );
  }

  if (!app) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>App not found</Text>
          <Text style={styles.errorMessage}>Could not load app data</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Icon name="play" size={28} color="#3B82F6" />
          <Text style={styles.title}>{app.AppName} Runtime</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Executor Mode</Text>
        </View>
        <Text style={styles.subtitle}>
          Runtime environment for executing configured applications
        </Text>
      </View>

      <View style={styles.sectionsContainer}>
        {/* Catalogs Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="list" size={24} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Catalogs</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Data catalogs available for runtime interaction
          </Text>
          
          {app.Catalogs && app.Catalogs.length > 0 ? (
            <View style={styles.itemsGrid}>
              {app.Catalogs.map((catalog) => (
                <TouchableOpacity
                  key={catalog}
                  style={styles.itemButton}
                  onPress={() => navigateToCatalog(catalog)}
                >
                  <Text style={styles.itemButtonText}>{catalog}</Text>
                  <Ionicons name="chevron-forward" size={16} color="#6B7280" />
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>No catalogs configured</Text>
          )}
        </View>

        {/* Events Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="calendar" size={24} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Events</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Event types available for runtime processing
          </Text>
          
          {app.Events && app.Events.length > 0 ? (
            <View style={styles.itemsGrid}>
              {app.Events.map((event) => (
                <TouchableOpacity
                  key={event}
                  style={styles.itemButton}
                  onPress={() => navigateToEvent(event)}
                >
                  <Text style={styles.itemButtonText}>{event}</Text>
                  <Ionicons name="chevron-forward" size={16} color="#6B7280" />
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>No events configured</Text>
          )}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <Text style={styles.actionsTitle}>Quick Actions</Text>
        <TouchableOpacity style={styles.actionButton} onPress={openConfigurator}>
          <Ionicons name="settings" size={20} color="#6B7280" />
          <Text style={styles.actionButtonText}>Configure App</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoCardTitle}>Executor App</Text>
        <Text style={styles.infoCardMessage}>
          This is the runtime environment where configured applications are executed.
          Use the Configurator (port 3000) to modify app structure and metadata.
        </Text>
      </View>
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
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    marginBottom: 24,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1D4ED8',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
  },
  sectionsContainer: {
    gap: 20,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  itemsGrid: {
    gap: 8,
  },
  itemButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  itemButtonText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
  actionsSection: {
    marginTop: 24,
    marginBottom: 16,
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  actionButtonText: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 8,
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