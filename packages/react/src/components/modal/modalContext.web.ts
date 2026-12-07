import {
  createContext,
  useContext,
  type Context,
  type MutableRefObject,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export interface ModalState {
  open: boolean
  unClosable?: boolean
  contentId: string
  setOpen: (open: boolean, event?: InteractionEvent) => void
  triggerRef: MutableRefObject<HTMLElement | null>
  contentRef: MutableRefObject<HTMLElement | null>
}

export const ModalContext: Context<ModalState | null> =
  createContext<ModalState | null>(null)

export function useModal(): ModalState {
  const state = useContext(ModalContext)
  if (!state) throw new Error("Modal parts must be inside a Modal")
  return state
}
