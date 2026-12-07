import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDrawerTitleStyles: () => { base: { text: TextStyle } } =
  makeStyle(() => ({ base: { text: { flexGrow: 1, maxWidth: "100%" } } }))
