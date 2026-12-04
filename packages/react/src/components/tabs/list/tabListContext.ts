import { createContext, useContext, type Context } from "react"

import type { TextColor } from "../../text/text.types"
import type { TabValue } from "../tabs.types"

export interface TabListState {
  color: TextColor | `${TextColor}`
  fullWidth: boolean
  /** Value of the tab that takes the tab stop: the selected one when it can be used, otherwise the first enabled one. */
  tabStop: TabValue | undefined
}

export const TabListContext: Context<TabListState | null> =
  createContext<TabListState | null>(null)

export function useTabList(): TabListState {
  const context = useContext(TabListContext)
  if (!context) throw new Error("Tab must be inside a TabList")
  return context
}
