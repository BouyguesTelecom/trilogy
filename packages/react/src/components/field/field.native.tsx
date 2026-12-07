import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./field.styles.native"
import {
  FieldAlignItems,
  FieldJustifyContent,
  FieldOrientation,
  type FieldProps,
} from "./field.types"

export type FieldNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<FieldProps>

const styles = StyleSheet.create({
  rootHorizontal: { flexDirection: "row" },
  alignCenter: { alignItems: "center" },
  alignFlexStart: { alignItems: "flex-start" },
  alignFlexEnd: { alignItems: "flex-end" },
  alignStretch: { alignItems: "stretch" },
  justifyCenter: { justifyContent: "center" },
  justifyFlexStart: { justifyContent: "flex-start" },
  justifyFlexEnd: { justifyContent: "flex-end" },
  justifySpaceBetween: { justifyContent: "space-between" },
  justifySpaceAround: { justifyContent: "space-around" },
})

/**
 * Field arranges a control with its label, description and error. Vertically, the parts are stacked; horizontally, they sit in a row, the control next to the content. `alignItems` and `justifyContent` place them, and are unset by default.
 * @param children {ReactNode} A `FieldContent` and the control, or a `FieldLabel`, the control, a `FieldDescription` and a `FieldError`
 * @param orientation {FieldOrientation | `${FieldOrientation}`} Layout axis: `horizontal` or `vertical`; defaults to `vertical`
 * @param alignItems {FieldAlignItems | `${FieldAlignItems}`} Aligns the parts on the cross axis: `center`, `flex-start`, `flex-end` or `stretch`; unset by default
 * @param justifyContent {FieldJustifyContent | `${FieldJustifyContent}`} Distributes the parts on the main axis: `center`, `flex-start`, `flex-end`, `space-between` or `space-around`; unset by default
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Field: ForwardRefExoticComponent<
  Props & RefAttributes<FieldNativeRef>
> = forwardRef<FieldNativeRef, Props>(
  (
    {
      orientation = FieldOrientation.vertical,
      alignItems,
      justifyContent,
      id,
      testId,
      style,
      children,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()

    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          orientation === FieldOrientation.horizontal
            ? [themedStyles.default[mode].rootHorizontal, styles.rootHorizontal]
            : themedStyles.default[mode].rootVertical,
          alignItems === FieldAlignItems.center && styles.alignCenter,
          alignItems === FieldAlignItems.flexStart && styles.alignFlexStart,
          alignItems === FieldAlignItems.flexEnd && styles.alignFlexEnd,
          alignItems === FieldAlignItems.stretch && styles.alignStretch,
          justifyContent === FieldJustifyContent.center && styles.justifyCenter,
          justifyContent === FieldJustifyContent.flexStart &&
            styles.justifyFlexStart,
          justifyContent === FieldJustifyContent.flexEnd &&
            styles.justifyFlexEnd,
          justifyContent === FieldJustifyContent.spaceBetween &&
            styles.justifySpaceBetween,
          justifyContent === FieldJustifyContent.spaceAround &&
            styles.justifySpaceAround,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)
Field.displayName = "Field"
