import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import {
  FieldAlignItems,
  FieldJustifyContent,
  FieldOrientation,
} from "./field.types"

type FieldStyles = {
  root: Record<FieldOrientation, ViewStyle>
  alignItems: Record<FieldAlignItems, ViewStyle>
  justifyContent: Record<FieldJustifyContent, ViewStyle>
}

export const useFieldStyles: () => FieldStyles = makeStyle((theme) => ({
  root: {
    [FieldOrientation.vertical]: { gap: theme.spacings.spacingXs },
    [FieldOrientation.horizontal]: {
      flexDirection: "row",
      gap: theme.spacings.spacingMd,
    },
  },
  alignItems: {
    [FieldAlignItems.center]: { alignItems: "center" },
    [FieldAlignItems.flexStart]: { alignItems: "flex-start" },
    [FieldAlignItems.flexEnd]: { alignItems: "flex-end" },
    [FieldAlignItems.stretch]: { alignItems: "stretch" },
  },
  justifyContent: {
    [FieldJustifyContent.center]: { justifyContent: "center" },
    [FieldJustifyContent.flexStart]: { justifyContent: "flex-start" },
    [FieldJustifyContent.flexEnd]: { justifyContent: "flex-end" },
    [FieldJustifyContent.spaceBetween]: { justifyContent: "space-between" },
    [FieldJustifyContent.spaceAround]: { justifyContent: "space-around" },
  },
}))
