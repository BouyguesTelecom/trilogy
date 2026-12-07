import {
  createContext,
  useContext,
  type ComponentRef,
  type Context,
  type MutableRefObject,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import type { View } from "react-native"
import type { usePanGesture } from "react-native-gesture-handler"

import type { DrawerProps } from "./drawer.types"

export interface DrawerNativeState {
  open: boolean
  controlled: boolean
  unClosable?: boolean
  contentId: string
  side: DrawerProps["side"]
  draggable: boolean
  snapPoints: number[]
  setOpen: (open: boolean, event?: InteractionEvent) => void
  triggerRef: MutableRefObject<ComponentRef<typeof View> | null>
}

export const DrawerNativeContext: Context<DrawerNativeState | null> =
  createContext<DrawerNativeState | null>(null)

export interface DrawerPanState {
  pan: ReturnType<typeof usePanGesture>
  bodyWaitsForPan: boolean
  setBodyAtTop: (atTop: boolean) => void
}

export const DrawerPanContext: Context<DrawerPanState | null> =
  createContext<DrawerPanState | null>(null)

export function useDrawerNative(): DrawerNativeState {
  const state = useContext(DrawerNativeContext)
  if (!state) throw new Error("Drawer parts must be inside a Drawer")
  return state
}
