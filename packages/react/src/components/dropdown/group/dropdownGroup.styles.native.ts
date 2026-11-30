import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownGroupStyles: () => { base: { view: ViewStyle } } =
  makeStyle(() => ({ base: { view: { flexDirection: "column" } } }))
