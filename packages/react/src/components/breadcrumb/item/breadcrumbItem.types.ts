import type { ElementType } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { OnClickProps } from "@/interfaces/onClickProps"

export interface BreadcrumbItemProps
  extends CommonProps, AccessibilityProps, OnClickProps {
  /** Marks the current page; defaults to false. */
  active?: boolean
  /** Destination for the link; omitted renders plain text. */
  href?: string
  /** Router link component; receives `to` on Web and `href` on Native. */
  routerLink?: ElementType
}
