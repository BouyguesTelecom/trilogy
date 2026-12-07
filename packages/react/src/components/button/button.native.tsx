import {
  Children,
  forwardRef,
  useMemo,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"
import {
  Pressable,
  type PressableRef,
} from "@/components/pressable/pressable.native"

import { themedStyles } from "./button.styles.native"
import { ButtonVariant, type ButtonProps } from "./button.types"

export type ButtonNativeRef = PressableRef

const styles = StyleSheet.create({
  baseLayout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
})

/**
 * Button Component
 * @param children {ReactNode} Button label or content
 * @param variant {ButtonVariant | `${ButtonVariant}`} Visual variant: `primary`, `secondary`, `ghost`, or `conversion`; defaults to `primary`
 * @param disabled {boolean} Prevents activation; defaults to `false`
 * @param onClick {(event: GestureResponderEvent) => void} Press handler
 * @param accessibilityLabel {string} Accessible label announced by assistive technology
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {ButtonMarkup} HTML element: `button`, `input`, `a`, or `div`;
defaults to `button` unless `href` or `to` selects a link
 * @param loading {boolean} Adds a `loading` class without disabling activation;
 defaults to `false`
 * @param fullWidth {boolean} Adds a `fullwidth` class; defaults to `false`
 * @param href {string} Link destination
 * @param to {string} Router destination
 * @param name {string} HTML element name
 * @param routerLink {ElementType} Router link component used with `to`
 * @param type {ButtonType} HTML button type: `button`, `reset`, or `submit`; defaults to `button` (`submit` for `input`)
 * @param id {string} Custom element identifier
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Button: ForwardRefExoticComponent<
  PropsWithChildren<ButtonProps> & RefAttributes<ButtonNativeRef>
> = forwardRef<ButtonNativeRef, PropsWithChildren<ButtonProps>>(
  (
    {
      children,
      variant = ButtonVariant.primary,
      disabled = false,
      onClick,
      testId,
      accessibilityLabel,
      style,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()

    const content = useMemo(
      () =>
        Children.map(children, (child) => {
          return typeof child === "string" || typeof child === "number" ? (
            <Text
              style={[
                themedStyles.default[mode][`${variant}Text`],
                disabled &&
                  themedStyles.default[mode][`${variant}DisabledText`],
              ]}
            >
              {child}
            </Text>
          ) : (
            child
          )
        }),
      [children, mode, variant, disabled]
    )
    return (
      <Pressable
        ref={ref}
        testID={testId}
        nativeID={testId}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        accessible={!!accessibilityLabel}
        accessibilityLabel={accessibilityLabel}
        disabled={disabled}
        onPress={onClick as unknown as (event: GestureResponderEvent) => void}
        style={({ pressed }) => [
          themedStyles.default[mode].baseLayout,
          styles.baseLayout,
          themedStyles.default[mode].baseButton,
          themedStyles.default[mode][`${variant}View`],
          pressed &&
            !disabled &&
            themedStyles.default[mode][`${variant}Pressed`],
          disabled && themedStyles.default[mode][`${variant}Disabled`],
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </Pressable>
    )
  }
)

Button.displayName = "Button"
