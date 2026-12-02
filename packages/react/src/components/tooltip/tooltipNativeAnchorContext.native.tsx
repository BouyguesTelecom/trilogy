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

export interface TooltipNativeFrame {
  x: number
  y: number
  width: number
  height: number
}

export interface TooltipNativeAnchorState {
  triggerRef: RefObject<ComponentRef<typeof View> | null>
  triggerFrame: TooltipNativeFrame | null
  setTriggerFrame: Dispatch<SetStateAction<TooltipNativeFrame | null>>
  contentFrame: TooltipNativeFrame | null
  setContentFrame: Dispatch<SetStateAction<TooltipNativeFrame | null>>
}

export const TooltipNativeAnchorContext: Context<TooltipNativeAnchorState | null> =
  createContext<TooltipNativeAnchorState | null>(null)

export function useTooltipNativeAnchor(): TooltipNativeAnchorState {
  const value = useContext(TooltipNativeAnchorContext)
  if (!value) throw new Error("Tooltip parts must be inside a Tooltip")
  return value
}

export function areTooltipNativeFramesEqual(
  first: TooltipNativeFrame | null,
  second: TooltipNativeFrame | null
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
