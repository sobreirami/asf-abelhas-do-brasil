const { config } = require('dotenv');

config(); // load .env into process.env

// .env is gitignored, so EAS builders only see variables created with `eas env:push`.
// Fail the build instead of shipping an app that cannot reach Firebase.
if (process.env.EAS_BUILD && !process.env.FIREBASE_PROJECT_ID) {
  throw new Error('Missing FIREBASE_* variables on EAS. See docs/SETUP.md > EAS Build.');
}

/** @type {{ expo: import('expo/config').ExpoConfig }} */
module.exports = {
  expo: {
    name: 'Abelhas do Brasil',
    slug: 'asf-abelhas-do-brasil',
    version: '1.0.0-rc2',
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: 'asfabelhasdobrasil',
    userInterfaceStyle: 'automatic',
    primaryColor: '#F5B800',
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.sobreirami.asfabelhasdobrasil',
      icon: './assets/images/icon.png',
      // Universal Links: substitua TEAMID pelo seu Apple Team ID
      // (developer.apple.com → Account → Membership)
      associatedDomains: ['applinks:asfabelhasdobrasil.com.br'],
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/images/adaptive-icon-foreground.png',
        backgroundImage: './assets/images/adaptive-icon-background.png',
        backgroundColor: '#F5B800',
      },
      predictiveBackGestureEnabled: false,
      package: 'com.sobreirami.asfabelhasdobrasil',
      // Added by the Expo template; the app never uses them
      blockedPermissions: [
        'android.permission.SYSTEM_ALERT_WINDOW',
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.WRITE_EXTERNAL_STORAGE',
      ],
      // App Links: autoVerify requer assetlinks.json válido no servidor
      // SHA-256: obter via `eas credentials --platform android`
      intentFilters: [
        {
          action: 'VIEW',
          autoVerify: true,
          data: [
            {
              scheme: 'https',
              host: 'asfabelhasdobrasil.com.br',
              pathPrefix: '/species',
            },
          ],
          category: ['BROWSABLE', 'DEFAULT'],
        },
      ],
    },
    plugins: [
      [
        'expo-splash-screen',
        {
          backgroundColor: '#F5B800',
          image: './assets/images/splash-icon-light.png',
          imageWidth: 200,
          dark: {
            backgroundColor: '#141814',
            image: './assets/images/splash-icon-dark.png',
          },
        },
      ],
      [
        'expo-build-properties',
        {
          android: {
            usePrecompiledHeaders: true,
          },
        },
      ],
      '@react-native-vector-icons/ionicons',
      'expo-router',
      'expo-image',
      'expo-font',
      'expo-web-browser',
    ],
    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },
    extra: {
      router: {},
      eas: {
        projectId: 'a0d5f249-00a0-4622-98ca-e79a4ba16f4c',
      },
      firebaseApiKey: process.env.FIREBASE_API_KEY,
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN,
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
      firebaseAppId: process.env.FIREBASE_APP_ID,
    },
    owner: 'sobreirami',
  },
};
