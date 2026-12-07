import {
  forwardRef,
  useCallback,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./cardGroupAddOn.styles.native"
import {
  CardGroupAddOnAlign,
  type CardGroupAddOnProps,
} from "./cardGroupAddOn.types"

export type CardGroupAddOnNativeRef = ComponentRef<typeof View>
// A zero-height box collapses its text on iOS, so the component offsets half its measured height instead.
const styles = StyleSheet.create({
  baseView: {
    zIndex: 1,
    flexDirection: "row",
    alignItems: "center",
    overflow: "visible",
  },
  alignStart: { justifyContent: "flex-start" },
  alignCenter: { justifyContent: "center" },
  alignEnd: { justifyContent: "flex-end" },
})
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
    const { mode } = useTrilogyContext()
    const [height, setHeight] = useState(0)
    const overlapStyle = useMemo(
      () => ({ marginTop: -height / 2, marginBottom: -height / 2 }),
      [height]
    )
    const onLayout = useCallback(
      (event: LayoutChangeEvent) => setHeight(event.nativeEvent.layout.height),
      []
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        onLayout={onLayout}
        style={[
          styles.baseView,
          align === CardGroupAddOnAlign.start
            ? styles.alignStart
            : align === CardGroupAddOnAlign.center
              ? styles.alignCenter
              : styles.alignEnd,
          overlapStyle,
          themedStyles.default[mode].paddingHorizontal,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)
CardGroupAddOn.displayName = "CardGroupAddOn"
