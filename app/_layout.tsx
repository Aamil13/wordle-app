import { initDatabase } from "@/localDb/pushToSqlLite";
import AppNavigator from "@/navigation/AppNavigator";
import AppProviders from "@/providers/AppProvider";
import { useTheme } from "@/utils/useTheme";
import { Toasts } from "@backpackapp-io/react-native-toast";
import * as Sentry from "@sentry/react-native";
import Constants from "expo-constants";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  // Set tracesSampleRate to 1.0 to capture 100% of transactions.
  // Reduce in production (e.g. 0.2) to control volume.
  tracesSampleRate: 1.0,
  // Attach the app version and build from expo-constants for every event.
  release: Constants.expoConfig?.version,
  // Enable debug logging in development to verify events are sent.
  debug: __DEV__,
});

function RootLayout() {
  const color = useTheme();

  const headerTextColor = color.text;
  const headerBgColor = color.background;

  const [fontsLoaded, fontError] = useFonts({
    jumpsWinter: require("../assets/fonts/JumpsWinter.otf"),
    IoSevca: require("../assets/fonts/IosevkaCharonMono-Regular.ttf"),
  });

  // Log font loading errors
  useEffect(() => {
    if (fontError) {
      console.error("Font loading error:", fontError);
      Sentry.captureException(fontError, { tags: { source: "font-load" } });
    }
  }, [fontError]);

  /**
   * App initialization — DB only, no onboarding check here.
   * Onboarding routing is handled by app/index.tsx.
   */
  useEffect(() => {
    initDatabase();
  }, []);

  /**
   * Hide splash when fonts are loaded (or errored)
   */
  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Don't render the navigator until fonts are ready.
  // Without this guard, screens that are navigated to directly (e.g. /main
  // for returning users) mount and commit their layout before the custom font
  // is available. The button/text sizes are then calculated against the system
  // fallback font and don't reflow when jumpsWinter loads — causing cut-off or
  // multi-line text. The SplashScreen hides this blank state from the user.
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppProviders headerBgColor={headerBgColor}>
      <AppNavigator
        headerTextColor={headerTextColor}
        headerBgColor={headerBgColor}
      />
      <Toasts
        defaultStyle={{
          view: { backgroundColor: color.toast_background },
          indicator: { borderColor: color.toast_indicator },
          text: { color: color.toast_text },
        }}
      />
    </AppProviders>
  );
}

export default Sentry.wrap(RootLayout);
