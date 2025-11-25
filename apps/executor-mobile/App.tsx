import React from 'react';
import { View, Text, StyleSheet, Platform, StatusBar } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  // If navigation libraries have issues, fall back to basic view
  const hasNavigationSupport = false; // Toggle this for testing
  
  if (!hasNavigationSupport) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        <Text style={styles.title}>UKube Executor</Text>
        <Text style={styles.subtitle}>Cross-platform React Native App</Text>
        <Text style={styles.platform}>
          Running on: {Platform.OS} - {Platform.OS === 'web' ? 'React Native Web' : 'Native'}
        </Text>
        <View style={styles.content}>
          <Text style={styles.description}>
            ✅ React Native Web is working!
          </Text>
          <Text style={styles.description}>
            ✅ Cross-platform components are rendering
          </Text>
          <Text style={styles.description}>
            ✅ Ready for navigation integration
          </Text>
        </View>
      </View>
    );
  }

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <AppNavigator />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 5,
  },
  platform: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 30,
    fontWeight: '500',
  },
  content: {
    alignItems: 'center',
  },
  description: {
    fontSize: 16,
    color: '#444',
    marginVertical: 5,
    textAlign: 'center',
  },
});
