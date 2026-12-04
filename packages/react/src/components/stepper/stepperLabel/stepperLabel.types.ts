import type { CommonProps } from "@/interfaces/commonProps"

export interface StepperLabelProps extends CommonProps {
  /** Builds the text from the active step, from 1, and the number of steps. Default: `Step <step> of <count>`. */
  getLabelText?: (step: number, count: number) => string
}
