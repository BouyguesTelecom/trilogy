import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type StepperStyles = {
  root: { view: ViewStyle }
  steps: { view: ViewStyle }
  list: { view: ViewStyle }
  label: { text: TextStyle }
  counter: { text: TextStyle }
}

export const useStepperStyles: () => StepperStyles = makeStyle((theme) => ({
  root: {
    view: { alignSelf: "stretch", gap: theme.spacings.spacingXxs },
  },
  steps: { view: { gap: theme.spacings.spacingXs } },
  list: { view: { flexDirection: "row", gap: theme.spacings.spacingXs } },
  label: {
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
    },
  },
  counter: {
    text: {
      color: theme.colors.colorSecondary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
      fontWeight: String(
        theme.fonts.fontWeightRegular
      ) as TextStyle["fontWeight"],
    },
  },
}))
