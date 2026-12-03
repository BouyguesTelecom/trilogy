import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const ARROW_SIZE = 6

type TooltipContentStyles = {
  overlay: { view: ViewStyle }
  content: { view: ViewStyle; text: TextStyle }
  textColor: Record<"primary" | "inverse", TextStyle>
  arrow: Record<"top" | "right" | "bottom" | "left", ViewStyle>
}

// The arrow is a border triangle drawn on the content edge facing the trigger.
export const useTooltipContentStyles: () => TooltipContentStyles = makeStyle(
  (theme) => ({
    overlay: {
      view: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
    },
    content: {
      view: {
        position: "absolute",
        alignSelf: "flex-start",
        paddingVertical: theme.spacings.spacingSm,
        paddingHorizontal: theme.spacings.spacingMd,
        borderRadius: theme.radius.radiusMd,
        flexGrow: 0,
        flexShrink: 1,
      },
      text: {
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeBase,
      },
    },
    textColor: {
      primary: { color: theme.colors.colorPrimary },
      inverse: { color: theme.colors.colorInverse },
    },
    arrow: {
      // Content below the trigger: the arrow sits on its top edge and points up.
      bottom: {
        position: "absolute",
        top: -ARROW_SIZE,
        borderLeftWidth: ARROW_SIZE,
        borderRightWidth: ARROW_SIZE,
        borderBottomWidth: ARROW_SIZE,
        borderLeftColor: "transparent",
        borderRightColor: "transparent",
      },
      top: {
        position: "absolute",
        bottom: -ARROW_SIZE,
        borderLeftWidth: ARROW_SIZE,
        borderRightWidth: ARROW_SIZE,
        borderTopWidth: ARROW_SIZE,
        borderLeftColor: "transparent",
        borderRightColor: "transparent",
      },
      right: {
        position: "absolute",
        left: -ARROW_SIZE,
        borderTopWidth: ARROW_SIZE,
        borderBottomWidth: ARROW_SIZE,
        borderRightWidth: ARROW_SIZE,
        borderTopColor: "transparent",
        borderBottomColor: "transparent",
      },
      left: {
        position: "absolute",
        right: -ARROW_SIZE,
        borderTopWidth: ARROW_SIZE,
        borderBottomWidth: ARROW_SIZE,
        borderLeftWidth: ARROW_SIZE,
        borderTopColor: "transparent",
        borderBottomColor: "transparent",
      },
    },
  })
)
