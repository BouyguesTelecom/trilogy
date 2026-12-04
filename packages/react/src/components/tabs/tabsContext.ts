import { createContext, useContext, type Context } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { TabValue } from "./tabs.types"

export interface TabsState {
  /** The selected value. */
  value: TabValue | undefined
  /** Prefix of the ids that link the tabs to their panels. */
  baseId: string
  select: (value: TabValue, event: InteractionEvent) => void
}

export const TabsContext: Context<TabsState | null> =
  createContext<TabsState | null>(null)

export function useTabs(): TabsState {
  const context = useContext(TabsContext)
  if (!context)
    throw new Error("Tab, TabList and TabPanel must be inside a Tabs")
  return context
}

export const getTabId = (baseId: string, value: TabValue): string =>
  `${baseId}-tab-${encodeURIComponent(String(value))}`

export const getTabPanelId = (baseId: string, value: TabValue): string =>
  `${baseId}-panel-${encodeURIComponent(String(value))}`
