const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

/**
 * When EXPO_NO_NATIVE_MODULES=1 (i.e. running under Expo Go), replace
 * react-native-google-mobile-ads with a no-op stub so Metro never evaluates
 * the TurboModuleRegistry.getEnforcing call that crashes in Expo Go.
 *
 * Usage:
 *   EXPO_NO_NATIVE_MODULES=1 npx expo start   ← Expo Go
 *   npx expo start                             ← dev build (real ads)
 */
if (process.env.EXPO_NO_NATIVE_MODULES === "1") {
  config.resolver.extraNodeModules = {
    ...config.resolver.extraNodeModules,
    "react-native-google-mobile-ads": path.resolve(
      __dirname,
      "stubs/googleMobileAds.ts"
    ),
  };
}

module.exports = config;
