import {
  getTrackingPermissionsAsync,
  PermissionStatus,
  requestTrackingPermissionsAsync,
} from "expo-tracking-transparency";
import { useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import mobileAds, { AdsConsent } from "react-native-google-mobile-ads";

/**
 * Runs the full AdMob startup sequence exactly once per app session:
 *   1. Gather UMP consent (shows the GDPR form when required).
 *   2. Request App Tracking Transparency on iOS (if UMP didn't handle it).
 *   3. Initialize the Google Mobile Ads SDK.
 *
 * Returns `adsReady` — true once the SDK is initialised and ads can load.
 *
 * Rules enforced:
 * - Consent is gathered BEFORE `mobileAds().initialize()` (ads may preload on init).
 * - `initialize()` is called at most once, even if the effect re-runs.
 * - If consent gathering errors, we still attempt to initialize using any
 *   consent status that was stored in the previous session (UMP spec).
 *
 * When running under Expo Go, start the dev server with:
 *   EXPO_NO_NATIVE_MODULES=1 npx expo start
 * Metro will swap the real package for a no-op stub (see metro.config.js).
 */
export function useAdsInit(): { adsReady: boolean } {
  const [adsReady, setAdsReady] = useState(false);
  // Guard so initialize() is called at most once even under StrictMode double-invoke.
  const initCalledRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function startGoogleMobileAdsSDK() {
      const { canRequestAds } = await AdsConsent.getConsentInfo();

      if (!canRequestAds || initCalledRef.current) {
        return;
      }

      initCalledRef.current = true;

      // On iOS, handle ATT manually when UMP hasn't already presented it.
      if (Platform.OS === "ios") {
        const { status } = await getTrackingPermissionsAsync();
        if (status === PermissionStatus.UNDETERMINED) {
          await requestTrackingPermissionsAsync();
        }
      }

      await mobileAds().initialize();

      if (!cancelled) {
        setAdsReady(true);
      }
    }

    // 1. Gather fresh consent (shows GDPR form when required), then try to init.
    AdsConsent.gatherConsent()
      .then(startGoogleMobileAdsSDK)
      .catch((error) => {
        // Log but don't block — use previous-session consent as fallback.
        console.warn("[Ads] Consent gathering failed:", error);
        startGoogleMobileAdsSDK().catch((e) =>
          console.warn("[Ads] SDK init failed:", e)
        );
      });

    // 2. Also attempt init immediately in case the previous session already
    //    has consent (parallel path — guard prevents double-init).
    startGoogleMobileAdsSDK().catch((e) =>
      console.warn("[Ads] SDK init failed:", e)
    );

    return () => {
      cancelled = true;
    };
  }, []);

  return { adsReady };
}
