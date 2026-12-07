import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./timelineItemContent.styles.native"
import type { TimelineItemContentProps } from "./timelineItemContent.types"

export type TimelineItemContentNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TimelineItemContentProps>

/**
 * TimelineItemContent wraps the content of a timeline item, for example a title, a description and a link, below its state text. Its children are free.
 * @param children {ReactNode} Content of the item
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TimelineItemContent: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineItemContentNativeRef>
> = forwardRef<TimelineItemContentNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const { mode } = useTrilogyContext()

    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[themedStyles.default[mode].root, style as StyleProp<ViewStyle>]}
      >
        {children}
      </View>
    )
  }
)
TimelineItemContent.displayName = "TimelineItemContent"
