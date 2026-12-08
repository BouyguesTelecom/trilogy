import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export enum LabelSize {
  xs = "xs",
  sm = "sm",
  base = "base",
  md = "md",
  lg = "lg",
  xl = "xl",
  xxl = "xxl",
  xxxl = "xxxl",
  xxxxl = "xxxxl",
}

export interface LabelUiProps {
  /** Optional typography size override. Values: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, `xxxxl`. When omitted, base typography is used. */
  size?: LabelSize | `${LabelSize}`
}

export interface LabelProps
  extends LabelUiProps, AccessibilityProps, CommonProps {
  /** Links the label to the control with this `id`, so a click on the label activates it and the control takes it as its name. Web only; ignored on Native. */
  htmlFor?: string
}
