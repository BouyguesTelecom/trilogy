import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownItemStyles: () => {
  base: { view: ViewStyle; text: TextStyle }
  state: { active: ViewStyle; activeText: TextStyle; disabledText: TextStyle }
} = makeStyle((theme) => ({
  base: {
    view: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacings.spacingXs,
      padding: theme.spacings.spacingSm,
      borderRadius: theme.radius.radiusSm,
      backgroundColor: theme.colors.backgroundPrimary,
    },
    text: {
      flexShrink: 1,
      flexWrap: "wrap",
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
    },
  },
  state: {
    active: { backgroundColor: theme.colors.backgroundPrimaryHover },
    activeText: {
      fontWeight: String(
        theme.fonts.fontWeightSemibold
      ) as TextStyle["fontWeight"],
    },
    disabledText: { color: theme.colors.colorDisabled },
  },
}))
