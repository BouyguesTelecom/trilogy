import { createContext, type Context } from "react"

import type { InputStatus } from "./input.types"

export interface InputGroupState {
  focused: boolean
  disabled: boolean
  status?: InputStatus | `${InputStatus}`
}

type InputGroupContextValue = {
  setState: (state: InputGroupState) => void
} | null

export const InputGroupContext: Context<InputGroupContextValue> =
  createContext<InputGroupContextValue>(null)
