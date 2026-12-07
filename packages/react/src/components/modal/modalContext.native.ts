import {
  createContext,
  useContext,
  type Context,
  type MutableRefObject,
} from "react"
import type { ComponentRef } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import type { View } from "react-native"

export interface ModalNativeState {
  open: boolean
  unClosable?: boolean
  contentId: string
  setOpen: (open: boolean, event?: InteractionEvent) => void
  triggerRef: MutableRefObject<ComponentRef<typeof View> | null>
}

export const ModalNativeContext: Context<ModalNativeState | null> =
  createContext<ModalNativeState | null>(null)

export function useModalNative(): ModalNativeState {
  const state = useContext(ModalNativeContext)
  if (!state) throw new Error("Modal parts must be inside a Modal")
  return state
}
