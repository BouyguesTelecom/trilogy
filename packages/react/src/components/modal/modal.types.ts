import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export interface ModalProps extends CommonProps {
  /** Controls visibility. */
  open?: boolean
  /** Initial visibility for uncontrolled use. Defaults to false. */
  defaultOpen?: boolean
  /** Reports a visibility change and the platform event that caused it. */
  onChange?: (open: boolean, event?: InteractionEvent) => void
  /** Reports a close request; event is undefined for the Native hardware back action. */
  onClose?: (event?: InteractionEvent) => void
  /** Prevents closing by pressing the backdrop; defaults to false. */
  unClosable?: boolean
}
