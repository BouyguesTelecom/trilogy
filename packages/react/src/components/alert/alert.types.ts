import type { ReactNode } from "react"
import { CommonProps } from "@/interfaces/commonProps"

export enum AlertStatus {
  information = "information",
  warning = "warning",
  success = "success",
  error = "error",
}

export interface AlertUiProps {
  /** Selects the alert status. Values: `information`, `warning`, `success`, `error`. Default: unset on Web; `information` on Native. */
  status?: AlertStatus | `${AlertStatus}`
}

export enum AlertMarkup {
  p = "p",
  h2 = "h2",
  h3 = "h3",
  h4 = "h4",
  h5 = "h5",
  h6 = "h6",
}

export interface AlertProps extends AlertUiProps, CommonProps {
  /** Optional title above the description. */
  title?: ReactNode
  /** Optional supporting message. */
  description?: ReactNode
  /** Optional icon before the message. */
  icon?: ReactNode
  /** HTML element for a text or numeric title on Web: `p` or `h2`–`h6`. Default: `p`. */
  markupTitle?: AlertMarkup | `${AlertMarkup}`
  /** HTML element for a text or numeric description on Web: `p` or `h2`–`h6`. Default: `p`. */
  markupDescription?: AlertMarkup | `${AlertMarkup}`
}
