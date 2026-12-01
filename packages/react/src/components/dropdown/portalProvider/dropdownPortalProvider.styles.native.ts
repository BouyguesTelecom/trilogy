import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownPortalProviderStyles: () => {
  root: { view: ViewStyle }
} = makeStyle(() => ({
  root: { view: { flex: 1 } },
}))
