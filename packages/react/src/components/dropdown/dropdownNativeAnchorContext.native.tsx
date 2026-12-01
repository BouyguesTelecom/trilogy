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

export type DropdownNativeAnchor = ComponentRef<typeof View>

export interface DropdownNativeFrame {
  x: number
  y: number
  width: number
  height: number
}

export interface DropdownNativeAnchorState {
  triggerRef: RefObject<DropdownNativeAnchor | null>
  triggerFrame: DropdownNativeFrame | null
  setTriggerFrame: Dispatch<SetStateAction<DropdownNativeFrame | null>>
  menuFrame: DropdownNativeFrame | null
  setMenuFrame: Dispatch<SetStateAction<DropdownNativeFrame | null>>
}

export const DropdownNativeAnchorContext: Context<DropdownNativeAnchorState | null> =
  createContext<DropdownNativeAnchorState | null>(null)

export function useDropdownNativeAnchor(): DropdownNativeAnchorState {
  const value = useContext(DropdownNativeAnchorContext)
  if (!value) throw new Error("Dropdown parts must be inside a Dropdown")
  return value
}

export function areDropdownNativeFramesEqual(
  first: DropdownNativeFrame | null,
  second: DropdownNativeFrame | null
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
