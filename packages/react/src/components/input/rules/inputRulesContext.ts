import { createContext, type Context, type ReactNode } from "react"

export interface InputRulesIcons {
  /** Icon of the rules that are `valid`; `undefined` keeps the default check mark. */
  validIcon?: ReactNode
  /** Icon of the rules that are not `valid`; `undefined` keeps the default cross. */
  invalidIcon?: ReactNode
}

export const InputRulesContext: Context<InputRulesIcons | null> =
  createContext<InputRulesIcons | null>(null)

/** Whether the rule sits in the second column, so Native can align it to the end. */
export const InputRulesEndContext: Context<boolean> =
  createContext<boolean>(false)
