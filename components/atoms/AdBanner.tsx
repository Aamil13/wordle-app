import { useAds } from "@/providers/AppProvider";
import { BannerAd, BannerAdSize, TestIds } from "react-native-google-mobile-ads";

/**
 * A banner ad component that only renders once the Mobile Ads SDK is
 * initialised (adsReady = true).
 *
 * During development the `unitId` defaults to the Google test banner ID so
 * you always see a "Test Ad" label — never your production unit.
 * Swap the prop for your real ad unit ID before releasing.
 *
 * Usage:
 *   <AdBanner />                              — test ID (default)
 *   <AdBanner unitId="ca-app-pub-xxx/yyy" />  — production ID
 *
 * When running under Expo Go, start the dev server with:
 *   EXPO_NO_NATIVE_MODULES=1 npx expo start
 * Metro will swap react-native-google-mobile-ads for a no-op stub.
 */
type Props = {
  unitId?: string;
  size?: BannerAdSize;
};

export default function AdBanner({
  unitId = TestIds.BANNER,
  size = BannerAdSize.BANNER,
}: Props) {
  const { adsReady } = useAds();

  if (!adsReady) {
    return null;
  }

  return (
    <BannerAd
      unitId={unitId}
      size={size}
      requestOptions={{ requestNonPersonalizedAdsOnly: true }}
    />
  );
}
