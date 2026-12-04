import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TimelineOrientation } from "../timeline.types"
import { TimelineItemState } from "./timelineItem.types"

type Orientation = Record<TimelineOrientation, ViewStyle>
type State = Record<TimelineItemState, ViewStyle>

type TimelineItemStyles = {
  item: Orientation
  rail: Orientation
  body: Orientation
  connector: Orientation & State
  caption: { text: TextStyle }
}

export const useTimelineItemStyles: () => TimelineItemStyles = makeStyle(
  (theme) => ({
    item: {
      [TimelineOrientation.vertical]: {
        flexDirection: "row",
        gap: theme.spacings.spacingSm,
      },
      [TimelineOrientation.horizontal]: {
        flex: 1,
        flexDirection: "column",
        gap: theme.spacings.spacingXs,
      },
    },
    rail: {
      [TimelineOrientation.vertical]: {
        alignItems: "center",
        minWidth: theme.spacings.spacingXl,
        gap: theme.spacings.spacingXxs,
        paddingBottom: theme.spacings.spacingXxs,
      },
      [TimelineOrientation.horizontal]: {
        flexDirection: "row",
        alignItems: "center",
        minHeight: theme.spacings.spacingXl,
        gap: theme.spacings.spacingXxs,
        paddingRight: theme.spacings.spacingXxs,
      },
    },
    body: {
      [TimelineOrientation.vertical]: {
        flex: 1,
        gap: theme.spacings.spacingXs,
        paddingBottom: theme.spacings.spacingMd,
      },
      [TimelineOrientation.horizontal]: { gap: theme.spacings.spacingXs },
    },
    connector: {
      [TimelineOrientation.vertical]: {
        flex: 1,
        width: theme.borderWidths.borderWidthMd,
      },
      [TimelineOrientation.horizontal]: {
        flex: 1,
        height: theme.borderWidths.borderWidthMd,
      },
      [TimelineItemState.completed]: {
        backgroundColor: theme.colors.borderMain,
      },
      [TimelineItemState.current]: {
        backgroundColor: theme.colors.borderMain,
      },
      [TimelineItemState.upcoming]: {
        backgroundColor: theme.colors.borderPrimary,
      },
    },
    caption: {
      text: {
        color: theme.colors.colorSecondary,
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeXs,
        fontWeight: String(
          theme.fonts.fontWeightRegular
        ) as TextStyle["fontWeight"],
      },
    },
  })
)
