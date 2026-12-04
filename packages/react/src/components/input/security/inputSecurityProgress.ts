import {
  Children,
  isValidElement,
  type PropsWithChildren,
  type ReactNode,
} from "react"

import { InputRule, type InputRuleProps } from "../rule"
import { InputRules } from "../rules"

export interface InputSecurityProgress {
  /** Number of `InputRule` elements that are `valid`. */
  completed: number
  /** Number of `InputRule` elements. */
  total: number
}

/** Counts the rules of the `InputRules` placed directly among the children, and how many are valid. */
export function getInputSecurityProgress(
  children: ReactNode
): InputSecurityProgress {
  let completed = 0
  let total = 0
  for (const list of Children.toArray(children)) {
    if (!isValidElement<PropsWithChildren>(list) || list.type !== InputRules)
      continue
    for (const rule of Children.toArray(list.props.children)) {
      if (!isValidElement<InputRuleProps>(rule) || rule.type !== InputRule)
        continue
      total += 1
      if (rule.props.valid) completed += 1
    }
  }
  return { completed, total }
}
