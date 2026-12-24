import { useEffect, useRef } from "react";
import { TestIds, useAppOpenAd } from "react-native-google-mobile-ads";

/**
 * Shows a Google App Open Ad once per app session, as soon as the SDK is
 * ready.
 *
 * Uses the options form of useAppOpenAd so autoLoad does the loading
 * automatically as soon as adsReady flips true — no manual load() call needed.
 *
 * In development the test App Open unit ID is used automatically.
 * Swap `unitId` for your production ad unit before releasing.
 */
export function useAppOpenAdOnLaunch({
  adsReady,
  unitId = TestIds.APP_OPEN,
}: {
  adsReady: boolean;
  unitId?: string;
}) {
  const shownRef = useRef(false);

  const { status, show, error } = useAppOpenAd({
    adUnitId: unitId,
    requestOptions: { requestNonPersonalizedAdsOnly: true },
    // autoLoad drives the load automatically the moment this flips true.
    autoLoad: adsReady,
  });

  // Show once it's loaded, exactly once per session.
  useEffect(() => {
    if (status === "loaded" && !shownRef.current) {
      shownRef.current = true;
      show();
    }
  }, [status, show]);

  useEffect(() => {
    if (error) {
      console.warn("[AppOpenAd] Failed to load:", error);
    }
  }, [error]);
}
