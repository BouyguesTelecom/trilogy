import { Children, isValidElement, type ReactNode } from "react"

import { SegmentedControlItem } from "./item"

export interface SegmentedControlEntry {
  value: string
  disabled: boolean
}

/** The items among the children of a control, in order, with their disabled state. */
export function getSegmentedControlEntries(
  children: ReactNode,
  disabled: boolean
): SegmentedControlEntry[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement<{ value: string; disabled?: boolean }>(child) &&
    child.type === SegmentedControlItem
      ? [
          {
            value: child.props.value,
            disabled: disabled || !!child.props.disabled,
          },
        ]
      : []
  )
}

/** The item that takes the tab stop: the selected one when it can be used, otherwise the first enabled one. */
export function getTabStop(
  entries: SegmentedControlEntry[],
  value: string | undefined
): string | undefined {
  const selected = entries.find(
    (entry) => entry.value === value && !entry.disabled
  )
  return (selected ?? entries.find((entry) => !entry.disabled))?.value
}
