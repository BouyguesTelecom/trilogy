import { createContext, type Context } from "react"

import type { InputSecurityProgress } from "./inputSecurityProgress"

export const InputSecurityContext: Context<InputSecurityProgress | null> =
  createContext<InputSecurityProgress | null>(null)
