import {
  forwardRef,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useCardGroupAddOnStyles } from "./cardGroupAddOn.styles.native"
import {
  CardGroupAddOnAlign,
  type CardGroupAddOnProps,
} from "./cardGroupAddOn.types"

export type CardGroupAddOnNativeRef = ComponentRef<typeof View>
/** CardGroupAddOn Component.
 * @param children {ReactNode} Content straddling the edge of the adjacent Card
 * @param align {CardGroupAddOnAlign} Logical alignment: `start`, `center` or `end`; defaults to `center`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const CardGroupAddOn: ForwardRefExoticComponent<
  PropsWithChildren<CardGroupAddOnProps> &
    RefAttributes<CardGroupAddOnNativeRef>
> = forwardRef<CardGroupAddOnNativeRef, PropsWithChildren<CardGroupAddOnProps>>(
  (
    { children, align = CardGroupAddOnAlign.center, id, testId, style },
    ref
  ) => {
    const styles = useCardGroupAddOnStyles()
    const [height, setHeight] = useState(0)
    const overlapStyle = useMemo(
      () => ({ marginTop: -height / 2, marginBottom: -height / 2 }),
      [height]
    )
    const onLayout = (event: LayoutChangeEvent) =>
      setHeight(event.nativeEvent.layout.height)
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        onLayout={onLayout}
        style={[
          styles.base.view,
          styles.align[align],
          overlapStyle,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)
CardGroupAddOn.displayName = "CardGroupAddOn"
