import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useFieldGroupStyles } from "./fieldGroup.styles.native"
import type { FieldGroupProps } from "./fieldGroup.types"

export type FieldGroupNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<FieldGroupProps>

/**
 * FieldGroup stacks several fields, or sets of fields, with the space between groups of controls.
 * @param children {ReactNode} `Field` and `FieldSet` children
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldGroup: ForwardRefExoticComponent<
  Props & RefAttributes<FieldGroupNativeRef>
> = forwardRef<FieldGroupNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const styles = useFieldGroupStyles()
    const rootStyle = useMemo(
      () => [styles.root.view, style as StyleProp<ViewStyle>],
      [styles, style]
    )

    return (
      <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
        {children}
      </View>
    )
  }
)
FieldGroup.displayName = "FieldGroup"
