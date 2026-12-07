import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDrawerCloseStyles: () => {
  base: { view: ViewStyle; text: TextStyle }
  icon: { text: TextStyle }
} = makeStyle((theme) => ({
  base: {
    view: {
      minWidth: theme.sizes.sizeMd,
      minHeight: theme.sizes.sizeMd,
      alignItems: "flex-end",
      justifyContent: "center",
      flexShrink: 0,
    },
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
    },
  },
  icon: { text: { fontSize: theme.fonts.fontSizeXxl } },
}))
