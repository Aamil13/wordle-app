/**
 * No-op stub for react-native-google-mobile-ads.
 * Metro swaps this in (via metro.config.js) when EXPO_NO_NATIVE_MODULES=1,
 * i.e. when running under Expo Go which lacks the RNGoogleMobileAdsModule
 * native binary. Every export matches the shape the app actually uses so
 * TypeScript stays happy without importing the real package.
 */

const noop = () => {};

export const AdsConsent = {
  gatherConsent: () => Promise.resolve({}),
  getConsentInfo: () => Promise.resolve({ canRequestAds: false }),
};

export const BannerAdSize = {
  BANNER: "BANNER",
};

export const TestIds = {
  BANNER: "ca-app-pub-3940256099942544/6300978111",
  APP_OPEN: "ca-app-pub-3940256099942544/9257395921",
};

export function BannerAd() {
  return null;
}

/** No-op hook matching the shape of useAppOpenAd from the real package. */
export function useAppOpenAd(
  _idOrOptions: string | null | { adUnitId: string | null; requestOptions?: object; autoLoad?: boolean },
  _requestOptions?: object
) {
  return {
    status: "idle" as const,
    isLoaded: false,
    isOpened: false,
    isClosed: false,
    isClicked: false,
    isShowing: false,
    autoLoad: false,
    clicked: false,
    impression: false,
    revenue: null,
    responseInfo: null,
    error: null,
    load: () => {},
    show: () => {},
    destroy: () => {},
    retry: () => {},
  };
}

/** Default export mirrors `mobileAds()` — a callable that returns { initialize }. */
export default function mobileAds() {
  return {
    initialize: () => Promise.resolve([]),
  };
}
