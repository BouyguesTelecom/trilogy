import {
  createContext,
  useContext,
  type ComponentRef,
  type Context,
  type RefObject,
} from "react"
import { View } from "react-native"

export type DropdownNativeAnchor = ComponentRef<typeof View>

export const DropdownNativeAnchorContext: Context<RefObject<DropdownNativeAnchor | null> | null> =
  createContext<RefObject<DropdownNativeAnchor | null> | null>(null)

export function useDropdownNativeAnchor(): RefObject<DropdownNativeAnchor | null> {
  const value = useContext(DropdownNativeAnchorContext)
  if (!value) throw new Error("Dropdown parts must be inside a Dropdown")
  return value
}
