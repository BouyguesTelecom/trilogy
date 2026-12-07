import type { ReactNode } from "react"
import { ScrollView as NativeScrollView } from "react-native"

type PanConfig = Record<string, unknown>

/** Config of the last rendered pan gesture, so tests can drive its callbacks. */
export const panGestures: { last: PanConfig | null } = { last: null }

export const usePanGesture = (config: PanConfig): PanConfig => {
  panGestures.last = config
  return config
}

export const GestureDetector = ({
  children,
}: {
  gesture: PanConfig
  children: ReactNode
}): ReactNode => children

export const GestureHandlerRootView = ({
  children,
}: {
  children: ReactNode
}): ReactNode => children

export const ScrollView: typeof NativeScrollView = NativeScrollView
