module.exports = function(api) {
  api.cache(true);
  return {
    presets: [
      '@react-native/babel-preset',
      ['@babel/preset-env', { targets: { node: 'current' } }],
      ['@babel/preset-react', { runtime: 'automatic' }],
      '@babel/preset-typescript',
    ],
    plugins: [
      'babel-plugin-react-native-web',
    ],
  };
};