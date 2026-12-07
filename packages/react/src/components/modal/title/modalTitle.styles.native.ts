import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useModalTitleStyles: () => { base: { text: TextStyle } } =
  makeStyle(() => ({
    base: { text: { flexShrink: 1 } },
  }))
