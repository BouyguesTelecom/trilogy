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
