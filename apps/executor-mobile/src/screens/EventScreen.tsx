import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import type { RootStackParamList } from '../../App';

type EventScreenRouteProp = RouteProp<RootStackParamList, 'Event'>;

interface EventLog {
  id: string;
  timestamp: string;
  status: 'success' | 'error' | 'pending';
  message: string;
  data?: any;
}

interface EventType {
  name: string;
  description: string;
  schema: any;
  recentLogs: EventLog[];
}

export default function EventScreen() {
  const route = useRoute<EventScreenRouteProp>();
  const { appName, eventName } = route.params;
  
  const [eventData, setEventData] = useState<EventType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEventData();
  }, [eventName]);

  const loadEventData = async () => {
    try {
      // Mock event data - in a real app, this would come from an API
      const mockEventData: EventType = {
        name: eventName,
        description: `Runtime processing for ${eventName} events`,
        schema: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            timestamp: { type: 'string' },
            userId: { type: 'string' },
            action: { type: 'string' },
            metadata: { type: 'object' }
          },
          required: ['id', 'timestamp', 'action']
        },
        recentLogs: [
          {
            id: '1',
            timestamp: '2024-01-07T14:30:00Z',
            status: 'success',
            message: 'Event processed successfully',
            data: { userId: 'user123', action: 'create' }
          },
          {
            id: '2',
            timestamp: '2024-01-07T14:25:00Z',
            status: 'success',
            message: 'Event processed successfully',
            data: { userId: 'user456', action: 'update' }
          },
          {
            id: '3',
            timestamp: '2024-01-07T14:20:00Z',
            status: 'error',
            message: 'Event processing failed: Invalid data format',
            data: { error: 'Missing required field: userId' }
          },
          {
            id: '4',
            timestamp: '2024-01-07T14:15:00Z',
            status: 'success',
            message: 'Event processed successfully',
            data: { userId: 'user789', action: 'delete' }
          },
        ]
      };
      
      setEventData(mockEventData);
    } catch (err) {
      console.error('Failed to load event data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load event data');
    } finally {
      setLoading(false);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <Ionicons name="checkmark-circle" size={20} color="#10B981" />;
      case 'error':
        return <Ionicons name="close-circle" size={20} color="#EF4444" />;
      case 'pending':
        return <Ionicons name="time" size={20} color="#F59E0B" />;
      default:
        return <Ionicons name="help-circle" size={20} color="#6B7280" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return '#10B981';
      case 'error':
        return '#EF4444';
      case 'pending':
        return '#F59E0B';
      default:
        return '#6B7280';
    }
  };

  const triggerTestEvent = () => {
    Alert.alert(
      'Trigger Test Event',
      `Would you like to trigger a test ${eventName} event?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Trigger', 
          onPress: () => {
            Alert.alert('Success', 'Test event triggered successfully!');
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading event data...</Text>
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

  if (!eventData) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Event not found</Text>
          <Text style={styles.errorMessage}>Could not load event data</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Ionicons name="flash" size={28} color="#F59E0B" />
          <Text style={styles.title}>{eventData.name}</Text>
        </View>
        <Text style={styles.subtitle}>App: {appName}</Text>
        <Text style={styles.description}>{eventData.description}</Text>
      </View>

      {/* Event Schema */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Event Schema</Text>
        <View style={styles.schemaContainer}>
          <Text style={styles.schemaText}>
            {JSON.stringify(eventData.schema, null, 2)}
          </Text>
        </View>
      </View>

      {/* Recent Event Logs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Event Logs</Text>
        <Text style={styles.sectionSubtitle}>
          {eventData.recentLogs.length} recent events
        </Text>
        
        <View style={styles.logsList}>
          {eventData.recentLogs.map((log) => (
            <View key={log.id} style={styles.logCard}>
              <View style={styles.logHeader}>
                <View style={styles.logStatus}>
                  {getStatusIcon(log.status)}
                  <Text style={[styles.logStatusText, { color: getStatusColor(log.status) }]}>
                    {log.status.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.logTimestamp}>
                  {formatTimestamp(log.timestamp)}
                </Text>
              </View>
              
              <Text style={styles.logMessage}>{log.message}</Text>
              
              {log.data && (
                <View style={styles.logData}>
                  <Text style={styles.logDataTitle}>Event Data:</Text>
                  <Text style={styles.logDataText}>
                    {JSON.stringify(log.data, null, 2)}
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsSection}>
        <Text style={styles.actionsTitle}>Event Actions</Text>
        <TouchableOpacity style={styles.actionButton} onPress={triggerTestEvent}>
          <Ionicons name="play" size={20} color="#3B82F6" />
          <Text style={styles.actionButtonText}>Trigger Test Event</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoCardTitle}>Event Runtime</Text>
        <Text style={styles.infoCardMessage}>
          This event type is active and processing in runtime mode. 
          Events are processed according to the configured schema and business logic.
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
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
  section: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  schemaContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 12,
  },
  schemaText: {
    fontSize: 12,
    color: '#374151',
    fontFamily: 'monospace',
  },
  logsList: {
    gap: 12,
  },
  logCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  logStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logStatusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  logTimestamp: {
    fontSize: 12,
    color: '#6B7280',
  },
  logMessage: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  logData: {
    backgroundColor: '#F9FAFB',
    borderRadius: 6,
    padding: 8,
  },
  logDataTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 4,
  },
  logDataText: {
    fontSize: 11,
    color: '#374151',
    fontFamily: 'monospace',
  },
  actionsSection: {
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
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#3B82F6',
    borderRadius: 8,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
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
    padding: 16,
  },
  infoCardTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E40AF',
    marginBottom: 4,
  },
  infoCardMessage: {
    fontSize: 12,
    color: '#1D4ED8',
    lineHeight: 18,
  },
});