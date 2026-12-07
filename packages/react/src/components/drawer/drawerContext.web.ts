import {
  createContext,
  useContext,
  type Context,
  type MutableRefObject,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { DrawerProps } from "./drawer.types"

export interface DrawerState {
  open: boolean
  unClosable?: boolean
  contentId: string
  side: DrawerProps["side"]
  draggable: boolean
  snapPoints: number[]
  setOpen: (open: boolean, event?: InteractionEvent) => void
  triggerRef: MutableRefObject<HTMLElement | null>
  contentRef: MutableRefObject<HTMLElement | null>
}

export const DrawerContext: Context<DrawerState | null> =
  createContext<DrawerState | null>(null)

export function useDrawer(): DrawerState {
  const state = useContext(DrawerContext)
  if (!state) throw new Error("Drawer parts must be inside a Drawer")
  return state
}
