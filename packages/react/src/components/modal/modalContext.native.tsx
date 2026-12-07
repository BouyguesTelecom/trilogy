import { createContext, useContext, type MutableRefObject } from "react"
import type { ComponentRef } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import type { View } from "react-native"

export interface ModalNativeState {
  open: boolean
  contentId: string
  setOpen: (open: boolean, event?: InteractionEvent) => void
  triggerRef: MutableRefObject<ComponentRef<typeof View> | null>
}
export const ModalNativeContext = createContext<ModalNativeState | null>(null)
export function useModalNative(): ModalNativeState {
  const state = useContext(ModalNativeContext)
  if (!state) throw new Error("Modal parts must be inside a Modal")
  return state
}
