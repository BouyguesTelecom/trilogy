import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TextColor } from "../../text/text.types"

type ProgressBarItemStyles = {
  base: { view: ViewStyle }
  colors: Record<TextColor, ViewStyle>
}

export const useProgressBarItemStyles: () => ProgressBarItemStyles = makeStyle(
  (theme) => ({
    base: { view: { flexBasis: 0, flexShrink: 0, minWidth: 0 } },
    colors: {
      [TextColor.primary]: { backgroundColor: theme.colors.colorPrimary },
      [TextColor.secondary]: { backgroundColor: theme.colors.colorSecondary },
      [TextColor.information]: {
        backgroundColor: theme.colors.colorInformation,
      },
      [TextColor.accent]: { backgroundColor: theme.colors.colorAccent },
      [TextColor.success]: { backgroundColor: theme.colors.colorSuccess },
      [TextColor.warning]: { backgroundColor: theme.colors.colorWarning },
      [TextColor.error]: { backgroundColor: theme.colors.colorError },
      [TextColor.brand]: { backgroundColor: theme.colors.colorBrand },
      [TextColor.inverse]: { backgroundColor: theme.colors.colorInverse },
    },
  })
)
