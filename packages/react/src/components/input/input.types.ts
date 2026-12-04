import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export enum InputType {
  text = "text",
  email = "email",
  password = "password",
  search = "search",
  number = "number",
}

export enum InputStatus {
  success = "success",
  warning = "warning",
  error = "error",
}

export interface InputUiProps {
  /** Visual validation status; unset by default. */
  status?: InputStatus | `${InputStatus}`
}

export interface InputProps
  extends InputUiProps, AccessibilityProps, CommonProps {
  /** Visible label, a `Label` linked to the input that names it. Optional: without it, name the input with `accessibilityLabel` or a `FieldLabel`. Rendered above the input, outside an `InputGroup`. */
  label?: ReactNode
  /** Input purpose. Values: `text`, `email`, `password`, `search`, `number`. Default: `text`. */
  type?: InputType | `${InputType}`
  /** Current value for controlled input. */
  value?: string
  /** Initial value for uncontrolled input. */
  defaultValue?: string
  /** Called synchronously with the new text and the original change event. */
  onValueChange?: (value: string, event: InteractionEvent) => void
  /** Hint displayed while the input is empty, not an accessible name. */
  placeholder?: string
  /** Prevents editing and exposes the disabled state. */
  disabled?: boolean
  /** Prevents editing while preserving the field value. */
  readOnly?: boolean
  /** Marks the value as required. */
  required?: boolean
  /** Maximum number of characters. */
  maxLength?: number
  /** Name submitted with a Web form. */
  name?: string
  /** IDs of Web description and error elements separated by spaces. */
  describedBy?: string
  /** Accessible description on Native. */
  accessibilityHint?: string
  /** Autofill hint, such as `email`, `username`, or `new-password`. */
  autoComplete?: string
  /** Called with the original focus event. */
  onFocus?: (event: InteractionEvent) => void
  /** Called with the original blur event. */
  onBlur?: (event: InteractionEvent) => void
  /** Called with the key (`event.key`) and the original event when a key is released. On Native, only hardware keyboards report it. */
  onKeyUp?: (key: string, event: InteractionEvent) => void
  /** Called with the key (`event.key`) and the original event when a key is pressed. On Web it relies on the deprecated `keypress` event. */
  onKeyPress?: (key: string, event: InteractionEvent) => void
  /** Called with the original event when the pointer enters the input. On Native, it is the pointer enter event. */
  onMouseEnter?: (event: InteractionEvent) => void
  /** Called with the original event when the pointer leaves the input. On Native, it is the pointer leave event. */
  onMouseLeave?: (event: InteractionEvent) => void
}
