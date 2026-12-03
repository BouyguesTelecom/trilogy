import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type SegmentedControlStyles = {
  root: { view: ViewStyle; disabled: ViewStyle }
  track: { view: ViewStyle }
  indicator: { view: ViewStyle }
}

export const useSegmentedControlStyles: () => SegmentedControlStyles =
  makeStyle((theme) => ({
    root: {
      view: {
        alignSelf: "stretch",
        padding: theme.spacings.spacingXxs,
        borderWidth: 1,
        borderColor: theme.colors.borderPrimary,
        borderRadius: theme.radius.radiusSm,
        backgroundColor: theme.colors.backgroundPrimary,
      },
      disabled: { opacity: 1 },
    },
    track: {
      view: { flexDirection: "row", columnGap: theme.spacings.spacingXxs },
    },
    indicator: {
      view: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        borderRadius: theme.radius.radiusSm,
        backgroundColor: theme.colors.backgroundSecondary,
      },
    },
  }))
