import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useOverlayPortalProviderStyles: () => {
  root: { view: ViewStyle }
} = makeStyle(() => ({
  root: { view: { flex: 1 } },
}))
