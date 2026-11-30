import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type BreadcrumbItemStyles = {
  base: { text: TextStyle }
  state: { active: TextStyle }
}
export const useBreadcrumbItemStyles: () => BreadcrumbItemStyles = makeStyle(
  (theme) => ({
    base: {
      text: {
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeBase,
        fontWeight: String(
          theme.fonts.fontWeightRegular
        ) as TextStyle["fontWeight"],
        color: theme.colors.colorPrimary,
        textDecorationLine: "underline",
      },
    },
    state: { active: { textDecorationLine: "none" } },
  })
)
