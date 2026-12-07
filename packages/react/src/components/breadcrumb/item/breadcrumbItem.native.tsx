import {
  forwardRef,
  useCallback,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import {
  Linking,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type TextStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./breadcrumbItem.styles.native"
import type { BreadcrumbItemProps } from "./breadcrumbItem.types"

export type BreadcrumbItemNativeRef = ComponentRef<typeof Text>

const styles = StyleSheet.create({
  linkText: { textDecorationLine: "underline" },
  activeText: { textDecorationLine: "none" },
})
/**
 * BreadcrumbItem navigation link or current page.
 * @param children {ReactNode} Item label
 * @param active {boolean} Marks the current page; defaults to false
 * @param href {string} Link destination
 * @param routerLink {ElementType} Router link component receiving `to` on Web and `href` on Native
 * @param onClick {(event: ClickEvent) => void} Called with the original activation event; preventDefault cancels link navigation
 * @param accessibilityLabel {string} Accessible item name, especially for icon-only controls
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const BreadcrumbItem: ForwardRefExoticComponent<
  PropsWithChildren<BreadcrumbItemProps> &
    RefAttributes<BreadcrumbItemNativeRef>
> = forwardRef<BreadcrumbItemNativeRef, PropsWithChildren<BreadcrumbItemProps>>(
  (
    {
      children,
      active = false,
      href,
      routerLink: RouterLink,
      onClick,
      accessibilityLabel,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()

    const accessibilityState = useMemo(
      () => (active ? { selected: true } : undefined),
      [active]
    )

    const handlePress = useCallback(
      (event: GestureResponderEvent) => {
        onClick?.(event as unknown as ClickEvent)
        if (!RouterLink && href && !event.isDefaultPrevented?.())
          void Linking.openURL(href)
      },
      [onClick, RouterLink, href]
    )

    if (href && RouterLink) {
      return (
        <RouterLink
          href={href}
          ref={ref}
          nativeID={id}
          testID={testId}
          accessibilityRole="link"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={accessibilityState}
          onPress={onClick ? handlePress : undefined}
          style={[
            themedStyles.default[mode].text,
            styles.linkText,
            active && styles.activeText,
            style as StyleProp<TextStyle>,
          ]}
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
        accessibilityRole={href ? "link" : onClick ? "button" : "text"}
        accessibilityLabel={accessibilityLabel}
        accessibilityState={accessibilityState}
        onPress={href || onClick ? handlePress : undefined}
        style={[
          themedStyles.default[mode].text,
          styles.linkText,
          active && styles.activeText,
          style as StyleProp<TextStyle>,
        ]}
      >
        {children}
      </Text>
    )
  }
)
BreadcrumbItem.displayName = "BreadcrumbItem"
