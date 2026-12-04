import type { CommonProps } from "@/interfaces/commonProps"

import type { TextProps } from "../../text/text.types"

/** Props for the description of a field, a smaller `Text` in the secondary color. */
export type FieldDescriptionProps = CommonProps & Pick<TextProps, "markup">
