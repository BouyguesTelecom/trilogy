import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export enum DrawerSide {
  top = "top",
  right = "right",
  bottom = "bottom",
  left = "left",
}

export interface DrawerProps extends CommonProps {
  /** Controls visibility. */
  open?: boolean
  /** Initial visibility for uncontrolled use. Defaults to false. */
  defaultOpen?: boolean
  /** Reports a visibility change and the platform event that caused it. */
  onChange?: (open: boolean, event?: InteractionEvent) => void
  /** Reports a close request; event is undefined for Native hardware back. */
  onClose?: (event?: InteractionEvent) => void
  /** Prevents backdrop presses from closing the drawer. */
  unClosable?: boolean
  /** Side from which the drawer appears. Default: bottom. */
  side?: DrawerSide | `${DrawerSide}`
  /** Enables drag interaction on supported platforms. Default: false. */
  draggable?: boolean
  /** Snap ratios greater than 0 and at most 1; each opening starts at the first valid value. */
  snapPoints?: number[]
}
