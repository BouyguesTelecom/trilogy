import {
  Children,
  createElement,
  isValidElement,
  type PropsWithChildren,
  type ReactElement,
  type ReactNode,
} from "react"

import type { TextColor } from "../text/text.types"
import { ProgressBarItem } from "./item"
import { ProgressBarItems, type ProgressBarItemsProps } from "./items"
import { ProgressBarLabel, type ProgressBarLabelProps } from "./label"
import { ProgressBarMarks } from "./marks"
import { getItemElements } from "./progressBarItemStates"

export interface ProgressBarEntry {
  value: number
  color?: TextColor | `${TextColor}`
}

export interface PreparedProgressBarChildren {
  /** The children, with the bar inserted when it comes from the `value` shorthand. */
  children: ReactNode[]
  label?: ReactElement<PropsWithChildren<ProgressBarLabelProps>>
  /** The segments of the bar: its items, or the one segment of the shorthand. */
  entries: ProgressBarEntry[]
}

/** Finds the label and the items among the children, and adds the bar of the `value` shorthand when there is no `ProgressBarItems`. */
export function prepareProgressBarChildren(
  source: ReactNode,
  value: number | undefined,
  color: TextColor | `${TextColor}` | undefined
): PreparedProgressBarChildren {
  const children = Children.toArray(source)
  let label: PreparedProgressBarChildren["label"]
  let items: ReactElement<PropsWithChildren<ProgressBarItemsProps>> | undefined
  let marksIndex = -1
  children.forEach((child, index) => {
    if (!isValidElement(child)) return
    if (child.type === ProgressBarLabel && !label) {
      label = child as ReactElement<PropsWithChildren<ProgressBarLabelProps>>
    } else if (child.type === ProgressBarItems && !items) {
      items = child as ReactElement<PropsWithChildren<ProgressBarItemsProps>>
    } else if (child.type === ProgressBarMarks && marksIndex < 0) {
      marksIndex = index
    }
  })

  if (items) {
    return {
      children,
      label,
      entries: getItemElements(items.props.children).map((element) => ({
        value: element.props.value,
        color: element.props.color,
      })),
    }
  }

  const shorthand =
    value === undefined
      ? null
      : createElement(ProgressBarItem, { value, color })
  children.splice(
    marksIndex >= 0 ? marksIndex : children.length,
    0,
    createElement(ProgressBarItems, { key: "progress-bar-items" }, shorthand)
  )
  return {
    children,
    label,
    entries: value === undefined ? [] : [{ value, color }],
  }
}

/** Plain text of some children, used to name the bar on Native. */
export function getChildrenText(children: ReactNode): string {
  return Children.toArray(children)
    .filter(
      (child): child is string | number =>
        typeof child === "string" || typeof child === "number"
    )
    .join("")
}
