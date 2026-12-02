import type { ReactNode } from "react"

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
