import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownItemStyles: () => {
  base: { view: ViewStyle; text: TextStyle }
  state: { active: ViewStyle; disabledText: TextStyle }
} = makeStyle((theme) => ({
  base: {
    view: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacings.spacingXs,
      paddingHorizontal: theme.spacings.spacingSm,
      paddingVertical: theme.spacings.spacingXs,
      backgroundColor: theme.colors.backgroundPrimary,
    },
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
    },
  },
  state: {
    active: { backgroundColor: theme.colors.backgroundPrimaryHover },
    disabledText: { color: theme.colors.colorDisabled },
  },
}))
