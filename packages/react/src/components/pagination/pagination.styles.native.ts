import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type PaginationStyles = {
  root: { view: ViewStyle }
  control: {
    view: ViewStyle
    arrow: ViewStyle
    current: ViewStyle
    pressed: ViewStyle
    disabled: ViewStyle
    text: TextStyle
    currentText: TextStyle
    disabledText: TextStyle
  }
  ellipsis: { view: ViewStyle; text: TextStyle }
}

export const usePaginationStyles: () => PaginationStyles = makeStyle(
  (theme) => ({
    root: {
      view: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        columnGap: theme.spacings.spacingXxs,
        rowGap: theme.spacings.spacingXxs,
      },
    },
    control: {
      view: {
        alignItems: "center",
        justifyContent: "center",
        minWidth: theme.sizes.sizeSm,
        height: theme.sizes.sizeSm,
        paddingHorizontal: theme.spacings.spacingXxs,
        borderRadius: theme.radius.radiusFull,
      },
      arrow: {
        flexDirection: "row",
        columnGap: theme.spacings.spacingXs,
        paddingHorizontal: theme.spacings.spacingXs,
      },
      current: { backgroundColor: theme.colors.backgroundSecondary },
      pressed: { backgroundColor: theme.colors.backgroundBrandSubtle },
      disabled: { backgroundColor: theme.colors.background },
      text: {
        color: theme.colors.colorPrimary,
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeBase,
        fontWeight: String(
          theme.fonts.fontWeightRegular
        ) as TextStyle["fontWeight"],
      },
      currentText: { color: theme.colors.colorInverse },
      disabledText: { color: theme.colors.colorDisabled },
    },
    ellipsis: {
      view: {
        alignItems: "center",
        justifyContent: "center",
        minWidth: theme.sizes.sizeSm,
        height: theme.sizes.sizeSm,
      },
      text: {
        color: theme.colors.colorPrimary,
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeBase,
      },
    },
  })
)
