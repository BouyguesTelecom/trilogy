import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = {
  root: { view: ViewStyle; end: ViewStyle }
  icon: { view: TextStyle; valid: TextStyle; invalid: TextStyle }
  text: { view: TextStyle; end: TextStyle }
}

export const useInputRuleStyles: () => Styles = makeStyle((theme) => ({
  root: {
    view: {
      width: "50%",
      paddingRight: theme.spacings.spacingXs,
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.spacings.spacingXs,
    },
    end: {
      flexDirection: "row-reverse",
      paddingRight: 0,
      paddingLeft: theme.spacings.spacingXs,
    },
  },
  icon: {
    view: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    valid: { color: theme.colors.colorSuccess },
    invalid: { color: theme.colors.colorSecondary },
  },
  text: {
    view: {
      flexShrink: 1,
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    end: { textAlign: "right" },
  },
}))
