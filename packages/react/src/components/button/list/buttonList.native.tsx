import {
  forwardRef,
  ForwardRefExoticComponent,
  PropsWithChildren,
  RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { buttonListStyles } from "./buttonList.styles.native"
import { ButtonListProps } from "./buttonList.types"

export type ButtonListRef = React.ComponentRef<typeof View>
type Props = PropsWithChildren<ButtonListProps>

/**
 * ButtonList Component
 * @param children {ReactNode} Actions arranged in the list
 * @param alignItems {ButtonListAlignItems | `${ButtonListAlignItems}`} Cross-axis alignment; React Native default is `stretch`
 * @param justifyContent {ButtonListJustifyContent | `${ButtonListJustifyContent}`} Main-axis distribution; React Native default is `flex-start`
 * @param orientation {ButtonListOrientation | `${ButtonListOrientation}`} Layout axis: `vertical` or `horizontal`; defaults to `vertical`
 * @param wrap {ButtonListWrap} Whether children wrap; defaults to `nowrap`
 * @param accessibilityLabel {string} Accepted by the type but not forwarded on either platform
 * @param id {string} Custom native view identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ButtonList: ForwardRefExoticComponent<
  Props & RefAttributes<ButtonListRef>
> = forwardRef<ButtonListRef, Props>(
  (
    {
      alignItems,
      orientation,
      justifyContent,
      id,
      testId,
      children,
      wrap,
      style,
    },
    ref
  ) => {
    return (
      <View
        ref={ref}
        id={id}
        testID={testId}
        nativeID={testId}
        style={[
          alignItems && buttonListStyles[`align${alignItems}`],
          justifyContent && buttonListStyles[`justify${justifyContent}`],
          orientation && buttonListStyles[`orientation${orientation}`],
          wrap && buttonListStyles[`wrap${wrap}`],
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)

ButtonList.displayName = "ButtonList"
