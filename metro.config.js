const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

/**
 * When EXPO_NO_NATIVE_MODULES=1 (i.e. running under Expo Go), redirect
 * react-native-google-mobile-ads to a no-op stub so Metro never evaluates
 * the TurboModuleRegistry.getEnforcing call that crashes in Expo Go.
 *
 * Usage:
 *   EXPO_NO_NATIVE_MODULES=1 npx expo start   ← Expo Go
 *   npx expo start                             ← dev build (real ads)
 */
if (process.env.EXPO_NO_NATIVE_MODULES === "1") {
  const stubPath = path.resolve(__dirname, "stubs/googleMobileAds.ts");

  const originalResolveRequest = config.resolver.resolveRequest;

  config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (moduleName === "react-native-google-mobile-ads") {
      return { filePath: stubPath, type: "sourceFile" };
    }
    // Fall through to the default resolver for everything else.
    if (originalResolveRequest) {
      return originalResolveRequest(context, moduleName, platform);
    }
    return context.resolveRequest(context, moduleName, platform);
  };
}

module.exports = config;
