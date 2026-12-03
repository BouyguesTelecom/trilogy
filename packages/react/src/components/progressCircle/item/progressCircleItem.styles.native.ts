import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TextColor } from "../../text/text.types"

// Colors are read from `color` because Svg takes them as props.
export const useProgressCircleItemStyles: () => {
  colors: Record<TextColor, TextStyle>
} = makeStyle((theme) => ({
  colors: {
    [TextColor.primary]: { color: theme.colors.colorPrimary },
    [TextColor.secondary]: { color: theme.colors.colorSecondary },
    [TextColor.information]: { color: theme.colors.colorInformation },
    [TextColor.accent]: { color: theme.colors.colorAccent },
    [TextColor.success]: { color: theme.colors.colorSuccess },
    [TextColor.warning]: { color: theme.colors.colorWarning },
    [TextColor.error]: { color: theme.colors.colorError },
    [TextColor.brand]: { color: theme.colors.colorBrand },
    [TextColor.inverse]: { color: theme.colors.colorInverse },
  },
}))
