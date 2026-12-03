import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type SegmentedControlItemStyles = {
  item: { view: ViewStyle; pressed: ViewStyle; disabled: ViewStyle }
  layer: { checked: ViewStyle }
  text: { normal: TextStyle; checked: TextStyle; disabled: TextStyle }
}

export const useSegmentedControlItemStyles: () => SegmentedControlItemStyles =
  makeStyle((theme) => {
    const base: TextStyle = {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      fontWeight: String(
        theme.fonts.fontWeightRegular
      ) as TextStyle["fontWeight"],
    }
    return {
      item: {
        view: {
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: theme.spacings.spacingSm,
          paddingHorizontal: theme.spacings.spacingMd,
          borderRadius: theme.radius.radiusSm,
        },
        pressed: { backgroundColor: theme.colors.backgroundPrimaryHover },
        disabled: { backgroundColor: theme.colors.backgroundPrimaryHover },
      },
      layer: {
        checked: {
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          alignItems: "center",
          justifyContent: "center",
        },
      },
      text: {
        normal: { ...base, color: theme.colors.colorPrimary },
        checked: { ...base, color: theme.colors.colorInverse },
        disabled: { ...base, color: theme.colors.colorDisabled },
      },
    }
  })
