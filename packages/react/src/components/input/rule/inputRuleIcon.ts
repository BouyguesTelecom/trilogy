import type { ReactNode } from "react"

/** The icon set by the rule, else by its list; `undefined` when neither sets one. */
export function resolveInputRuleIcon(
  own: ReactNode,
  inherited: ReactNode
): ReactNode {
  return own !== undefined ? own : inherited
}
