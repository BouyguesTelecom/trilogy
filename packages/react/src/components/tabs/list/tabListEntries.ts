import { Children, isValidElement, type ReactNode } from "react"

import { Tab } from "../tab"
import type { TabValue } from "../tabs.types"

export interface TabEntry {
  value: TabValue
  disabled: boolean
}

/** The tabs among the children of a list, in order, with their value (their position without `value`) and disabled state. */
export function getTabEntries(children: ReactNode): TabEntry[] {
  let index = 0
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ value?: TabValue; disabled?: boolean }>(child))
      return []
    if (child.type !== Tab) return []
    const position = index++
    return [
      {
        value: child.props.value ?? position,
        disabled: !!child.props.disabled,
      },
    ]
  })
}

/** The tab that takes the tab stop: the selected one when it can be used, otherwise the first enabled one. */
export function getTabStop(
  entries: TabEntry[],
  value: TabValue | undefined
): TabValue | undefined {
  const selected = entries.find(
    (entry) => entry.value === value && !entry.disabled
  )
  return (selected ?? entries.find((entry) => !entry.disabled))?.value
}
