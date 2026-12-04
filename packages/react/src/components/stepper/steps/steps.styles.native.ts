import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type StepsStyles = {
  root: { view: ViewStyle }
  list: { view: ViewStyle }
  label: { text: TextStyle }
}

export const useStepsStyles: () => StepsStyles = makeStyle((theme) => ({
  root: { view: { gap: theme.spacings.spacingXs } },
  list: { view: { flexDirection: "row", gap: theme.spacings.spacingXs } },
  label: {
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
    },
  },
}))
