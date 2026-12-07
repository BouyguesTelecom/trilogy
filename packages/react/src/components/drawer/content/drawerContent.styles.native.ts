import { StyleSheet, type ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { DrawerSide } from "../drawer.types"

export const useDrawerContentStyles: () => {
  overlay: { view: ViewStyle }
  backdrop: { view: ViewStyle }
  panel: { view: ViewStyle }
  sides: Record<DrawerSide, ViewStyle>
} = makeStyle((theme) => ({
  overlay: { view: { flex: 1 } },
  backdrop: {
    view: {
      ...StyleSheet.absoluteFill,
      backgroundColor: theme.colors.backgroundOverlay,
    },
  },
  panel: {
    view: {
      position: "absolute",
      backgroundColor: theme.colors.backgroundPrimary,
      overflow: "hidden",
    },
  },
  sides: {
    bottom: {
      bottom: 0,
      left: 0,
      right: 0,
      maxHeight: "90%",
      borderTopLeftRadius: theme.radius.radiusLg,
      borderTopRightRadius: theme.radius.radiusLg,
    },
    top: {
      top: 0,
      left: 0,
      right: 0,
      maxHeight: "90%",
      borderBottomLeftRadius: theme.radius.radiusLg,
      borderBottomRightRadius: theme.radius.radiusLg,
    },
    left: { top: 0, bottom: 0, left: 0, width: "90%", maxWidth: 480 },
    right: { top: 0, bottom: 0, right: 0, width: "90%", maxWidth: 480 },
  },
}))
