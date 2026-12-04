import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type SwitchStyles = {
  root: { view: ViewStyle; fit: ViewStyle; fullWidth: ViewStyle }
  track: {
    view: ViewStyle
    unchecked: ViewStyle
    checked: ViewStyle
    disabled: ViewStyle
  }
  thumb: {
    view: ViewStyle
    unchecked: ViewStyle
    checked: ViewStyle
    disabled: ViewStyle
  }
  label: { disabled: TextStyle }
}

export const useSwitchStyles: () => SwitchStyles = makeStyle((theme) => ({
  root: {
    view: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacings.spacingMd,
    },
    fit: { alignSelf: "auto" },
    fullWidth: { alignSelf: "stretch", justifyContent: "space-between" },
  },
  track: {
    view: {
      width: theme.sizes.sizeMd,
      height: theme.spacings.spacingLg,
      padding: theme.borderWidths.borderWidthMd,
      justifyContent: "center",
      borderRadius: theme.radius.radiusFull,
    },
    unchecked: { backgroundColor: theme.colors.borderPrimary },
    checked: { backgroundColor: theme.colors.backgroundSecondary },
    disabled: { backgroundColor: theme.colors.backgroundFieldDisabled },
  },
  thumb: {
    view: {
      width: theme.iconSizes.iconSizeSm,
      height: theme.iconSizes.iconSizeSm,
      borderWidth: theme.borderWidths.borderWidthSm,
      borderRadius: theme.radius.radiusFull,
      backgroundColor: theme.colors.backgroundPrimary,
    },
    unchecked: { borderColor: theme.colors.borderPrimary },
    checked: { borderColor: theme.colors.borderMain },
    disabled: { borderColor: theme.colors.borderDisabled },
  },
  label: { disabled: { color: theme.colors.colorDisabled } },
}))
