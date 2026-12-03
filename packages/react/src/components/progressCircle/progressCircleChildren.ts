import {
  Children,
  createElement,
  isValidElement,
  type PropsWithChildren,
  type ReactElement,
  type ReactNode,
} from "react"

import type { TextColor } from "../text/text.types"
import { ProgressCircleItem } from "./item"
import { ProgressCircleItems, type ProgressCircleItemsProps } from "./items"
import { getItemElements } from "./progressCircleItemStates"

export interface ProgressCircleEntry {
  value: number
  color?: TextColor | `${TextColor}`
}

export interface PreparedProgressCircleChildren {
  /** The children, with the ring inserted first when it comes from the `value` shorthand. */
  children: ReactNode[]
  /** The arcs of the ring: its items, or the one arc of the shorthand. */
  entries: ProgressCircleEntry[]
}

/** Finds the items among the children, and adds the ring of the `value` shorthand when there is no `ProgressCircleItems`. */
export function prepareProgressCircleChildren(
  source: ReactNode,
  value: number | undefined,
  color: TextColor | `${TextColor}` | undefined
): PreparedProgressCircleChildren {
  const children = Children.toArray(source)
  const items = children.find(
    (
      child
    ): child is ReactElement<PropsWithChildren<ProgressCircleItemsProps>> =>
      isValidElement(child) && child.type === ProgressCircleItems
  )
  if (items) {
    return {
      children,
      entries: getItemElements(items.props.children).map((element) => ({
        value: element.props.value,
        color: element.props.color,
      })),
    }
  }
  const shorthand =
    value === undefined
      ? null
      : createElement(ProgressCircleItem, { value, color })
  children.unshift(
    createElement(
      ProgressCircleItems,
      { key: "progress-circle-items" },
      shorthand
    )
  )
  return {
    children,
    entries: value === undefined ? [] : [{ value, color }],
  }
}
