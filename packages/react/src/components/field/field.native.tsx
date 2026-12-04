import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useFieldStyles } from "./field.styles.native"
import {
  FieldAlignItems,
  FieldJustifyContent,
  FieldOrientation,
  type FieldProps,
} from "./field.types"

export type FieldNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<FieldProps>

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
    const styles = useFieldStyles()
    const safeOrientation = styles.root[orientation as FieldOrientation]
      ? (orientation as FieldOrientation)
      : FieldOrientation.vertical
    const rootStyle = useMemo(
      () => [
        styles.root[safeOrientation],
        alignItems && styles.alignItems[alignItems as FieldAlignItems],
        justifyContent &&
          styles.justifyContent[justifyContent as FieldJustifyContent],
        style as StyleProp<ViewStyle>,
      ],
      [styles, safeOrientation, alignItems, justifyContent, style]
    )

    return (
      <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
        {children}
      </View>
    )
  }
)
Field.displayName = "Field"
