import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export interface BreadcrumbProps extends CommonProps, AccessibilityProps {
  /** Decorative separator between items; defaults to `›`. Pass null to hide it. */
  separator?: ReactNode
}
