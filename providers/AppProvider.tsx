import NetworkBanner from "@/components/molecules/networkBanner";
import { AudioProvider } from "@/context/audio";
import { NetworkProvider } from "@/context/network";
import { useAdsInit } from "@/hooks/useAdsInit";
import { queryClient } from "@/lib/queryClient";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { QueryClientProvider } from "@tanstack/react-query";
import { createContext, ReactNode, useContext } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

type Props = {
  children: ReactNode;
  headerBgColor: string;
};

/** Exposes `adsReady` so any component can gate ad loading on SDK init. */
const AdsContext = createContext<{ adsReady: boolean }>({ adsReady: false });
export function useAds() {
  return useContext(AdsContext);
}

function AdsInitProvider({ children }: { children: ReactNode }) {
  const { adsReady } = useAdsInit();
  return (
    <AdsContext.Provider value={{ adsReady }}>{children}</AdsContext.Provider>
  );
}

export default function AppProviders({ children, headerBgColor }: Props) {
  return (
    <NetworkProvider>
      <QueryClientProvider client={queryClient}>
        <AudioProvider>
          <AdsInitProvider>
            <NetworkBanner />
            <GestureHandlerRootView
              style={{ flex: 1, backgroundColor: headerBgColor }}
            >
              <BottomSheetModalProvider>{children}</BottomSheetModalProvider>
            </GestureHandlerRootView>
          </AdsInitProvider>
        </AudioProvider>
      </QueryClientProvider>
    </NetworkProvider>
  );
}
