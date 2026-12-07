import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./fieldGroup.styles.native"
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
    const { mode } = useTrilogyContext()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          themedStyles.default[mode].rootView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)
FieldGroup.displayName = "FieldGroup"
