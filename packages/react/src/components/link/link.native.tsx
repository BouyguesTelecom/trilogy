import {
  forwardRef,
  useCallback,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import {
  Linking,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type TextStyle,
} from "react-native"

import { useLinkStyles } from "./link.styles.native"
import type { LinkProps } from "./link.types"

export type LinkNativeRef = ComponentRef<typeof Text>

/**
 * Link navigates to a destination. It can stand alone or sit inside a text.
 * @param children {ReactNode} Link content: text, optionally with an icon
 * @param size {TextSize | `${TextSize}`} Text size; inherits the surrounding text by default
 * @param color {TextColor | `${TextColor}`} Link color; defaults to `primary`
 * @param href {string} Link destination opened with `Linking`
 * @param to {string} Router destination handed to `routerLink`; used as `href` without `routerLink`
 * @param routerLink {ElementType} Router link component receiving `href`
 * @param onClick {(event: ClickEvent) => void} Press handler; `preventDefault()` cancels the navigation
 * @param accessibilityLabel {string} Accessible name when the content is only an icon
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param blank {boolean} Opens the destination in a new tab with `target="_blank"` and `rel="noopener noreferrer"`; defaults to false
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Link: ForwardRefExoticComponent<
  PropsWithChildren<LinkProps> & RefAttributes<LinkNativeRef>
> = forwardRef<LinkNativeRef, PropsWithChildren<LinkProps>>(
  (
    {
      children,
      size,
      color,
      href,
      to,
      routerLink: RouterLink,
      accessibilityLabel,
      onClick,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const styles = useLinkStyles()
    const destination = href ?? to

    const handlePress = useCallback(
      (event: GestureResponderEvent) => {
        onClick?.(event as unknown as ClickEvent)
        if (RouterLink || !destination || event.isDefaultPrevented?.()) return
        void Linking.openURL(destination)
      },
      [RouterLink, destination, onClick]
    )

    const textStyle = [
      styles.base.text,
      size && styles.sizes[size as keyof typeof styles.sizes],
      color && styles.colors[color as keyof typeof styles.colors],
      style as StyleProp<TextStyle>,
    ]

    if (RouterLink && destination) {
      return (
        <RouterLink
          href={destination}
          ref={ref}
          nativeID={id}
          testID={testId}
          accessibilityRole="link"
          accessibilityLabel={accessibilityLabel}
          onPress={handlePress}
          style={textStyle}
        >
          {children}
        </RouterLink>
      )
    }
    return (
      <Text
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="link"
        accessibilityLabel={accessibilityLabel}
        onPress={handlePress}
        style={textStyle}
      >
        {children}
      </Text>
    )
  }
)
Link.displayName = "Link"
