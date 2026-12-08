import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import { HelpStatus as TextareaStatus } from "../help/help.types"

export { HelpStatus as TextareaStatus } from "../help/help.types"

export enum TextareaAutoCapitalize {
  none = "none",
  sentences = "sentences",
  words = "words",
  characters = "characters",
}

export enum TextareaEnterKeyHint {
  enter = "enter",
  done = "done",
  go = "go",
  next = "next",
  previous = "previous",
  search = "search",
  send = "send",
}

export interface TextareaUiProps {
  /** Visual validation status; unset by default. */
  status?: TextareaStatus | `${TextareaStatus}`
}

export interface TextareaProps
  extends TextareaUiProps, AccessibilityProps, CommonProps {
  /** Visible label linked to the field. */
  label?: ReactNode
  /** Example or supplementary text below the label. */
  sample?: string
  /** Help text or custom content below the field. */
  help?: ReactNode
  /** Controlled text value. */
  value?: string
  /** Initial uncontrolled text value. */
  defaultValue?: string
  /** Reports the new text and the original change event. */
  onChange?: (value: string, event: InteractionEvent) => void
  /** Hint displayed when empty; not an accessible name. */
  placeholder?: string
  /** Prevents interaction. */
  disabled?: boolean
  /** Prevents editing while preserving the value. */
  readOnly?: boolean
  /** Marks the field as required. */
  required?: boolean
  /** Maximum text length; also displays the character counter. */
  maxLength?: number
  /** Initial visible line count. Default: 4. */
  rows?: number
  /** Automatic capitalization. */
  autoCapitalize?: TextareaAutoCapitalize | `${TextareaAutoCapitalize}`
  /** Keyboard action key label. */
  enterKeyHint?: TextareaEnterKeyHint | `${TextareaEnterKeyHint}`
  /** Autofill hint. */
  autoComplete?: string
  /** Focuses the field when first shown. */
  autoFocus?: boolean
  /** Reports the original focus event. */
  onFocus?: (event: InteractionEvent) => void
  /** Reports the original blur event. */
  onBlur?: (event: InteractionEvent) => void
  /** Reports the key and original key-up event. */
  onKeyUp?: (key: string, event: InteractionEvent) => void
  /** Reports the key and original key-press event. */
  onKeyPress?: (key: string, event: InteractionEvent) => void
  /** Reports the pointer-enter event. */
  onMouseEnter?: (event: InteractionEvent) => void
  /** Reports the pointer-leave event. */
  onMouseLeave?: (event: InteractionEvent) => void
  /** Form field name on Web. */
  name?: string
  /** IDs of additional descriptions on Web. */
  describedBy?: string
  /** Accessible description on Native. */
  accessibilityHint?: string
}
