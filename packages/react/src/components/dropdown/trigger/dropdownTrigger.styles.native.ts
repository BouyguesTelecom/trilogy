import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownTriggerStyles: () => {
  base: { view: ViewStyle; text: TextStyle }
} = makeStyle((theme) => ({
  base: {
    view: { alignSelf: "flex-start" },
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
    },
  },
}))
