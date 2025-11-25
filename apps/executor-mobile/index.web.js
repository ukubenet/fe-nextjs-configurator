import { AppRegistry } from 'react-native';
import App from './App';

// Register the app for web
AppRegistry.registerComponent('UKubeExecutorMobile', () => App);

// Run the app on web
AppRegistry.runApplication('UKubeExecutorMobile', {
  initialProps: {},
  rootTag: document.getElementById('root'),
});