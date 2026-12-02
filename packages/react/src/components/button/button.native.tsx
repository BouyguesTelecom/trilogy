import {
  Children,
  forwardRef,
  useMemo,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import {
  Pressable,
  type PressableRef,
} from "@/components/pressable/pressable.native"

import { useButtonStyles } from "./button.styles.native"
import { ButtonVariant, type ButtonProps } from "./button.types"

export type ButtonNativeRef = PressableRef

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
    const styles = useButtonStyles()
    const generatedStyles = styles[variant]

    const textStyle = useMemo(
      () => [generatedStyles.text, disabled && generatedStyles.disabledText],
      [generatedStyles.text, generatedStyles.disabledText, disabled]
    )

    const content = useMemo(
      () =>
        Children.map(children, (child) => {
          return typeof child === "string" || typeof child === "number" ? (
            <Text style={textStyle}>{child}</Text>
          ) : (
            child
          )
        }),
      [children, textStyle]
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
          styles.base.layout,
          styles.base.button,
          generatedStyles.view,
          pressed && !disabled && generatedStyles.pressed,
          disabled && generatedStyles.disabled,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </Pressable>
    )
  }
)

Button.displayName = "Button"
