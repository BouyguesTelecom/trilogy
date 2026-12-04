import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { TimelineItemContentProps } from "./timelineItemContent.types"

export type TimelineItemContentRef = HTMLDivElement
type Props = PropsWithChildren<TimelineItemContentProps>

/**
 * TimelineItemContent wraps the content of a timeline item, for example a title, a description and a link, below its state text. Its children are free.
 * @param children {ReactNode} Content of the item
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TimelineItemContent: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineItemContentRef>
> = forwardRef<TimelineItemContentRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const classes = useHashClass(clsx("timeline-item-content", className))

    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
      </div>
    )
  }
)
TimelineItemContent.displayName = "TimelineItemContent"
