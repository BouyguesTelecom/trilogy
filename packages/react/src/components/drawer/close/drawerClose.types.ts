import type { PropsWithChildren } from "react"
import type { CommonProps } from "@/interfaces/commonProps"

/** Props for the drawer close action; inherits `CommonProps`. */
export interface DrawerCloseProps extends PropsWithChildren<CommonProps> {
  /** Accessible name announced for the close control. */
  accessibilityLabel?: string
}
