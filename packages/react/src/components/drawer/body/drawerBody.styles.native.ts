import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDrawerBodyStyles: () => {
  base: { view: ViewStyle }
  scroll: { view: ViewStyle }
  content: { view: ViewStyle }
  compact: { view: ViewStyle }
} = makeStyle((theme) => ({
  base: {
    view: {
      backgroundColor: theme.colors.backgroundPrimary,
      flexShrink: 1,
      minHeight: 0,
    },
  },
  scroll: { view: { flexGrow: 0, flexShrink: 1 } },
  content: { view: { padding: theme.spacings.spacingMd } },
  compact: { view: { paddingVertical: 0 } },
}))
