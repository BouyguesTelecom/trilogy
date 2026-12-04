import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useTimelineItemContentStyles: () => {
  root: { view: ViewStyle }
} = makeStyle((theme) => ({
  root: { view: { gap: theme.spacings.spacingXs } },
}))
