import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type BreadcrumbStyles = {
  root: { view: ViewStyle }
  separator: { view: ViewStyle; text: TextStyle }
}
export const useBreadcrumbStyles: () => BreadcrumbStyles = makeStyle(
  (theme) => ({
    root: {
      view: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        columnGap: theme.spacings.spacingXs,
        rowGap: theme.spacings.spacingXs,
      },
    },
    separator: {
      view: { flexShrink: 0 },
      text: {
        color: theme.colors.colorPrimary,
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeBase,
        fontWeight: String(
          theme.fonts.fontWeightRegular
        ) as TextStyle["fontWeight"],
      },
    },
  })
)
