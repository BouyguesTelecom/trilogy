import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { CountdownSize } from "./countdown.types"

type CountdownStyles = {
  base: { view: ViewStyle; text: TextStyle; unit: TextStyle }
  sizeView: Record<CountdownSize, ViewStyle>
  sizeText: Record<CountdownSize, TextStyle>
}
export const useCountdownStyles: () => CountdownStyles = makeStyle((theme) => ({
  base: {
    view: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.backgroundAccentSubtle,
      paddingHorizontal: theme.spacings.spacingSm,
      paddingVertical: theme.spacings.spacingXs,
    },
    text: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      color: theme.colors.colorPrimary,
      fontWeight: String(
        theme.fonts.fontWeightSemibold
      ) as TextStyle["fontWeight"],
    },
    unit: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeXs,
      color: theme.colors.colorPrimary,
      fontWeight: String(
        theme.fonts.fontWeightRegular
      ) as TextStyle["fontWeight"],
    },
  },
  sizeView: {
    [CountdownSize.default]: { borderRadius: theme.radius.radiusMd },
    [CountdownSize.small]: { borderRadius: theme.radius.radiusSm },
  },
  sizeText: {
    [CountdownSize.default]: { fontSize: theme.fonts.fontSizeMd },
    [CountdownSize.small]: { fontSize: theme.fonts.fontSizeBase },
  },
}))
