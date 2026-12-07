import type { PropsWithChildren } from "react"
import type { CommonProps } from "@/interfaces/commonProps"

/** Props for the modal close action; inherits `CommonProps`. */
export interface ModalCloseProps extends PropsWithChildren<CommonProps> {
  /** Accessible name announced for the close control. */
  accessibilityLabel?: string
}
