import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

// The track color is read from `color` because Svg takes colors as props.
export const useProgressCircleItemsStyles: () => {
  track: { color: TextStyle }
} = makeStyle((theme) => ({
  track: { color: { color: theme.colors.borderPrimary } },
}))
