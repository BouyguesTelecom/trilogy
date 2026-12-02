import {
  createContext,
  useContext,
  type ComponentRef,
  type Context,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from "react"
import { View } from "react-native"

export interface PopoverNativeFrame {
  x: number
  y: number
  width: number
  height: number
}

export interface PopoverNativeAnchorState {
  triggerRef: RefObject<ComponentRef<typeof View> | null>
  triggerFrame: PopoverNativeFrame | null
  setTriggerFrame: Dispatch<SetStateAction<PopoverNativeFrame | null>>
  contentFrame: PopoverNativeFrame | null
  setContentFrame: Dispatch<SetStateAction<PopoverNativeFrame | null>>
}

export const PopoverNativeAnchorContext: Context<PopoverNativeAnchorState | null> =
  createContext<PopoverNativeAnchorState | null>(null)

export function usePopoverNativeAnchor(): PopoverNativeAnchorState {
  const value = useContext(PopoverNativeAnchorContext)
  if (!value) throw new Error("Popover parts must be inside a Popover")
  return value
}

export function arePopoverNativeFramesEqual(
  first: PopoverNativeFrame | null,
  second: PopoverNativeFrame | null
): boolean {
  if (first === second) return true
  if (!first || !second) return false
  return (
    first.x === second.x &&
    first.y === second.y &&
    first.width === second.width &&
    first.height === second.height
  )
}
