import {
  forwardRef,
  ForwardRefExoticComponent,
  PropsWithChildren,
  RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { ButtonListProps } from "./buttonList.types"

export type ButtonListRef = React.ComponentRef<typeof View>
type Props = PropsWithChildren<ButtonListProps>
type ButtonListNativeStyles = Record<string, ViewStyle>

const styles = StyleSheet.create<ButtonListNativeStyles>({
  aligncenter: { alignItems: "center" },
  "alignflex-start": { alignItems: "flex-start" },
  "alignflex-end": { alignItems: "flex-end" },
  alignstretch: { alignItems: "stretch" },
  justifycenter: { justifyContent: "center" },
  "justifyflex-start": { justifyContent: "flex-start" },
  "justifyflex-end": { justifyContent: "flex-end" },
  "justifyspace-between": { justifyContent: "space-between" },
  "justifyspace-around": { justifyContent: "space-around" },
  orientationhorizontal: { flexDirection: "row" },
  orientationvertical: { flexDirection: "column" },
  wrapwrap: { flexWrap: "wrap" },
  wrapnowrap: { flexWrap: "nowrap" },
})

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
          alignItems && styles[`align${alignItems}`],
          justifyContent && styles[`justify${justifyContent}`],
          orientation && styles[`orientation${orientation}`],
          wrap && styles[`wrap${wrap}`],
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)

ButtonList.displayName = "ButtonList"
