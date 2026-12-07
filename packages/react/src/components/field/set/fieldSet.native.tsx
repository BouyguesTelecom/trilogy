import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./fieldSet.styles.native"
import type { FieldSetProps } from "./fieldSet.types"

export type FieldSetNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<FieldSetProps>

/**
 * FieldSet gathers related fields under a `FieldLegend`. It is a `fieldset` on Web and a group on Native, so assistive technologies announce the legend with each field.
 * @param children {ReactNode} A `FieldLegend` and `Field` children
 * @param accessibilityLabel {string} Accessible name of the set
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldSet: ForwardRefExoticComponent<
  Props & RefAttributes<FieldSetNativeRef>
> = forwardRef<FieldSetNativeRef, Props>(
  ({ accessibilityLabel, id, testId, style, children }, ref) => {
    const { mode } = useTrilogyContext()

    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        role="group"
        accessibilityLabel={accessibilityLabel}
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
FieldSet.displayName = "FieldSet"
