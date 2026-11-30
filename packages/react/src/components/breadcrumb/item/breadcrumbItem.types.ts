import type { ElementType } from "react"
import type { CommonProps } from "@/interfaces/commonProps"

export interface BreadcrumbItemProps extends CommonProps {
  /** Marks the current page; defaults to false. */
  active?: boolean
  /** Destination for the link; omitted renders plain text. */
  href?: string
  /** Router link component; receives `to` on Web and `href` on Native. */
  routerLink?: ElementType
}
