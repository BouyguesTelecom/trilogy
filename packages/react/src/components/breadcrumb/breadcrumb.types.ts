import type { ReactNode } from "react"
import type { CommonProps } from "@/interfaces/commonProps"

export interface BreadcrumbProps extends CommonProps {
  /** Decorative separator between items; defaults to `›`. Pass null to hide it. */
  separator?: ReactNode
}
