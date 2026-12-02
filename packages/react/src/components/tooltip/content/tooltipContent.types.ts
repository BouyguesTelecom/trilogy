import type { BackgroundColors } from "@/interfaces/backgroundColors"
import type { CommonProps } from "@/interfaces/commonProps"

export interface TooltipContentProps extends CommonProps {
  /** Semantic background color of the content and its arrow; the text color adapts to it. Default: `secondary`. */
  background?: BackgroundColors | `${BackgroundColors}`
}
