import { useContext } from "react"
import {
  trilogyContext,
  type TrilogyContextValue,
} from "@/contexts/trilogyContext"

export function useTrilogyContext(): TrilogyContextValue {
  return useContext(trilogyContext)
}
