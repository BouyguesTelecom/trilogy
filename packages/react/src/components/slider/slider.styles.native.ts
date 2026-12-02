import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type SliderStyles = {
  root: { view: ViewStyle }
  label: { text: TextStyle; disabled: TextStyle }
  control: { view: ViewStyle }
  track: { view: ViewStyle; small: ViewStyle }
  range: { view: ViewStyle; small: ViewStyle; disabled: ViewStyle }
  thumb: { view: ViewStyle }
  marks: { view: ViewStyle }
  mark: { view: ViewStyle; text: TextStyle; disabledText: TextStyle }
}

export const useSliderStyles: () => SliderStyles = makeStyle((theme) => {
  const thumb = theme.spacings.spacingLg
  const thickness = theme.spacings.spacingXs
  const thin = theme.spacings.spacingXxs
  const textBase: TextStyle = {
    color: theme.colors.colorPrimary,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeBase,
    fontWeight: String(
      theme.fonts.fontWeightRegular
    ) as TextStyle["fontWeight"],
  }
  const bar: ViewStyle = {
    position: "absolute",
    top: (thumb - thickness) / 2,
    height: thickness,
    borderRadius: theme.radius.radiusFull,
  }
  return {
    root: {
      view: { alignSelf: "stretch", rowGap: theme.spacings.spacingXs },
    },
    label: {
      text: textBase,
      disabled: { color: theme.colors.colorDisabled },
    },
    control: { view: { height: thumb, justifyContent: "center" } },
    track: {
      view: {
        ...bar,
        left: 0,
        right: 0,
        backgroundColor: theme.colors.borderPrimary,
      },
      small: { top: (thumb - thin) / 2, height: thin },
    },
    range: {
      view: { ...bar, backgroundColor: theme.colors.backgroundSecondary },
      small: { top: (thumb - thin) / 2, height: thin },
      disabled: { backgroundColor: theme.colors.colorDisabled },
    },
    thumb: {
      view: {
        position: "absolute",
        top: 0,
        width: thumb,
        height: thumb,
        borderRadius: theme.radius.radiusFull,
        borderWidth: 1,
        borderColor: theme.colors.borderPrimary,
        backgroundColor: theme.colors.backgroundPrimary,
        elevation: 2,
        shadowColor: "#000000",
        shadowOpacity: 0.16,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 1 },
      },
    },
    marks: { view: { height: theme.fonts.fontSizeBase * 1.5 } },
    mark: {
      view: { position: "absolute", top: 0 },
      text: {
        ...textBase,
        fontWeight: String(
          theme.fonts.fontWeightBold
        ) as TextStyle["fontWeight"],
      },
      disabledText: { color: theme.colors.colorDisabled },
    },
  }
})
