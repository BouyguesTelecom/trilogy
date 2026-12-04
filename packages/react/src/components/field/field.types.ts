import type { CommonProps } from "@/interfaces/commonProps"

export enum FieldOrientation {
  horizontal = "horizontal",
  vertical = "vertical",
}

export enum FieldAlignItems {
  center = "center",
  flexStart = "flex-start",
  flexEnd = "flex-end",
  stretch = "stretch",
}

export enum FieldJustifyContent {
  center = "center",
  flexStart = "flex-start",
  flexEnd = "flex-end",
  spaceBetween = "space-between",
  spaceAround = "space-around",
}

export interface FieldUiProps {
  /** Layout axis of the field. `vertical` stacks its parts; `horizontal` puts them in a row, the control next to the content. Values: `horizontal`, `vertical`. Default: `vertical`. */
  orientation?: FieldOrientation | `${FieldOrientation}`
  /** Aligns the parts on the cross axis, for example `flex-start` to put a switch level with the label. Values: `center`, `flex-start`, `flex-end`, `stretch`. Default: unset. */
  alignItems?: FieldAlignItems | `${FieldAlignItems}`
  /** Distributes the parts on the main axis, for example `space-between` to put a switch at the other end. Values: `center`, `flex-start`, `flex-end`, `space-between`, `space-around`. Default: unset. */
  justifyContent?: FieldJustifyContent | `${FieldJustifyContent}`
}

/** Props for a field, a control with its label, description and error. Its children are a `FieldContent` and the control, or a `FieldLabel`, the control, a `FieldDescription` and a `FieldError` directly. */
export interface FieldProps extends FieldUiProps, CommonProps {}
