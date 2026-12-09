import type { ComponentType } from "react"

/** Icon component a theme can provide, whatever the icon library. */
export type ThemeIcon = ComponentType<{
  size?: number
  color?: string
  strokeWidth?: number
}>
