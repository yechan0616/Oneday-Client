import type { ExpoConfig } from 'expo/config'

const config: ExpoConfig = {
  name: 'Oneday',
  slug: 'oneday',
  scheme: 'oneday',
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: 'app.yechan.oneday',
    usesAppleSignIn: true,
  },
  android: {
    package: 'app.yechan.oneday',
  },
  plugins: [
    'expo-router',
    'expo-status-bar',
    'expo-splash-screen',
    'expo-secure-store',
    'expo-apple-authentication',
    '@react-native-community/datetimepicker',
  ],
  experiments: {
    typedRoutes: true,
  },
}

export default config
