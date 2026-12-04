import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TimelineOrientation } from "./timeline.types"

type TimelineStyles = {
  root: Record<TimelineOrientation, ViewStyle>
}

export const useTimelineStyles: () => TimelineStyles = makeStyle(() => ({
  root: {
    [TimelineOrientation.vertical]: { flexDirection: "column" },
    [TimelineOrientation.horizontal]: { flexDirection: "row" },
  },
}))
