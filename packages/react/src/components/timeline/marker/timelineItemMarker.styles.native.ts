import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import {
  TimelineItemState,
  TimelineItemStatus,
} from "../item/timelineItem.types"

type TimelineItemMarkerStyles = {
  marker: { view: ViewStyle; small: ViewStyle } & Record<
    TimelineItemState,
    ViewStyle
  >
  status: Record<TimelineItemStatus, ViewStyle>
  dot: { view: ViewStyle }
  number: { text: TextStyle }
  check: { text: TextStyle }
}

export const useTimelineItemMarkerStyles: () => TimelineItemMarkerStyles =
  makeStyle((theme) => ({
    marker: {
      view: {
        width: theme.spacings.spacingXl,
        height: theme.spacings.spacingXl,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: theme.radius.radiusFull,
      },
      small: {
        width: theme.spacings.spacingMd,
        height: theme.spacings.spacingMd,
      },
      [TimelineItemState.completed]: {
        backgroundColor: theme.colors.backgroundSecondary,
      },
      [TimelineItemState.current]: {
        backgroundColor: theme.colors.backgroundSecondary,
      },
      [TimelineItemState.upcoming]: {
        backgroundColor: theme.colors.backgroundPressed,
      },
    },
    status: {
      [TimelineItemStatus.information]: {
        backgroundColor: theme.colors.backgroundInformation,
      },
      [TimelineItemStatus.warning]: {
        backgroundColor: theme.colors.backgroundWarning,
      },
      [TimelineItemStatus.success]: {
        backgroundColor: theme.colors.backgroundSuccess,
      },
      [TimelineItemStatus.error]: {
        backgroundColor: theme.colors.backgroundError,
      },
    },
    dot: {
      view: {
        width: theme.spacings.spacingSm,
        height: theme.spacings.spacingSm,
        borderRadius: theme.radius.radiusFull,
        backgroundColor: theme.colors.colorInverse,
      },
    },
    number: {
      text: {
        color: theme.colors.colorInverse,
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeSm,
        fontWeight: String(
          theme.fonts.fontWeightBold
        ) as TextStyle["fontWeight"],
      },
    },
    check: { text: { color: theme.colors.colorInverse } },
  }))
