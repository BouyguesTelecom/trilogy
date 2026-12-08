import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import { HelpStatus as InputStatus } from "../help/help.types"

export { HelpStatus as InputStatus } from "../help/help.types"

export enum InputType {
  text = "text",
  email = "email",
  password = "password",
  search = "search",
  number = "number",
  tel = "tel",
  url = "url",
  date = "date",
  datetimeLocal = "datetime-local",
}

export enum InputAutoCapitalize {
  none = "none",
  sentences = "sentences",
  words = "words",
  characters = "characters",
}

export enum InputEnterKeyHint {
  enter = "enter",
  done = "done",
  go = "go",
  next = "next",
  previous = "previous",
  search = "search",
  send = "send",
}

export interface InputUiProps {
  /** Visual validation status; unset by default. */
  status?: InputStatus | `${InputStatus}`
}

export interface InputProps
  extends InputUiProps, AccessibilityProps, CommonProps {
  /** Content placed before the input inside its control. Interactive content needs its own accessible name. */
  addOnStart?: ReactNode
  /** Content placed after the input inside its control. Interactive content needs its own accessible name. */
  addOnEnd?: ReactNode
  /** Shows the password-strength gauge when the input type is `password`. */
  securityGauge?: boolean
  /** Requirements evaluated against the current input value when `securityGauge` is enabled. */
  securityRules?: InputSecurityRule[]
  /** Visible label, a `Label` linked to the input that names it. Optional: without it, name the input with `accessibilityLabel` or a `FieldLabel`. */
  label?: ReactNode
  /** Example or supplementary text shown below the label. Web shows it even without a label; Native shows it when a label is present. */
  sample?: string
  /** Help content shown below the input. String content gets the input status color; custom nodes are rendered as supplied. */
  help?: string | ReactNode
  /** Input purpose. Values: `text`, `email`, `password`, `search`, `number`, `tel`, `url`, `date`, `datetime-local`. Default: `text`. On Native, `email`, `number`, `tel` and `url` pick the matching keyboard, `password` hides the text, and `date` and `datetime-local` are plain text fields. */
  type?: InputType | `${InputType}`
  /** Current value for controlled input. */
  value?: string
  /** Initial value for uncontrolled input. */
  defaultValue?: string
  /** Called synchronously with the new text and the original change event. */
  onChange?: (value: string, event: InteractionEvent) => void
  /** Hint displayed while the input is empty, not an accessible name. */
  placeholder?: string
  /** Prevents editing and exposes the disabled state. */
  disabled?: boolean
  /** Prevents editing while preserving the field value. */
  readOnly?: boolean
  /** Marks the value as required. With a `label`, a ` *` in the accent color follows the label, hidden from assistive technologies. */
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
  /** Capitalizes the typed text automatically. Values: `none`, `sentences`, `words`, `characters`. Default: `none` for `email` and `password`, the platform default otherwise. */
  autoCapitalize?: InputAutoCapitalize | `${InputAutoCapitalize}`
  /** Label of the action key of the keyboard. Values: `enter`, `done`, `go`, `next`, `previous`, `search`, `send`. */
  enterKeyHint?: InputEnterKeyHint | `${InputEnterKeyHint}`
  /** Focuses the input when it is first shown. Use it sparingly: it moves the focus without a user action. */
  autoFocus?: boolean
  /** Lowest value of a `number` or `date` input. Web only; ignored on Native. */
  min?: number | string
  /** Highest value of a `number` or `date` input. Web only; ignored on Native. */
  max?: number | string
  /** Increment for a `number` input. Web only; Native text inputs do not enforce numeric increments. */
  step?: number | string
  /** Formats the text on every change, for example a phone number or a card number. It also formats `value` and `defaultValue` when they are shown, and `onChange` receives the formatted text. On Web the caret keeps the number of letters and digits before it; on Native it goes to the end when the text changes. Memoize it to keep the input stable. */
  formatPattern?: (value: string) => string
  /** Called with the text and the original event when the user submits: the Enter key on Web, the action key of the keyboard on Native. */
  onSubmit?: (value: string, event: InteractionEvent) => void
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

/** A password requirement evaluated by `patternValidator`. */
export interface InputSecurityRule {
  /** Visible requirement text. */
  label?: string
  /** Pattern tested against the current input value. */
  patternValidator?: RegExp
  /** Additional data attributes on the rendered requirement. Web only. */
  dataAttribute?: Record<string, string | boolean | number>
}
