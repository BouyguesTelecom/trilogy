import type { CommonProps } from "@/interfaces/commonProps"

import type { TextProps } from "../../text/text.types"

/** Props for the error message of a field, a smaller `Text` in the error color, announced when it appears. */
export type FieldErrorProps = CommonProps & Pick<TextProps, "markup">
