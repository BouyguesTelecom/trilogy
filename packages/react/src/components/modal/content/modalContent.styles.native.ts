import { StyleSheet, type ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useModalContentStyles: () => {
  overlay: { view: ViewStyle }
  backdrop: { view: ViewStyle }
  content: { view: ViewStyle }
} = makeStyle((theme) => ({
  overlay: {
    view: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: theme.spacings.spacingMd,
    },
  },
  backdrop: {
    view: {
      ...StyleSheet.absoluteFill,
      backgroundColor: theme.colors.backgroundOverlay,
    },
  },
  content: {
    view: {
      width: "90%",
      maxHeight: "90%",
      borderRadius: theme.radius.radiusLg,
      backgroundColor: theme.colors.backgroundPrimary,
      overflow: "hidden",
    },
  },
}))
