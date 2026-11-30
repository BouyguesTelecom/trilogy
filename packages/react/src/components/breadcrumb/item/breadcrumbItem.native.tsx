import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Linking, Text, type StyleProp, type TextStyle } from "react-native"

import { useBreadcrumbItemStyles } from "./breadcrumbItem.styles.native"
import type { BreadcrumbItemProps } from "./breadcrumbItem.types"

export type BreadcrumbItemNativeRef = ComponentRef<typeof Text>
/**
 * BreadcrumbItem navigation link or current page.
 * @param children {ReactNode} Item label
 * @param active {boolean} Marks the current page; defaults to false
 * @param href {string} Link destination opened by Linking when no router is provided
 * @param routerLink {ElementType} Router link component receiving `href`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes; ignored on Native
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
      id,
      testId,
      style,
    },
    ref
  ) => {
    const styles = useBreadcrumbItemStyles()
    const textStyle = [
      styles.base.text,
      active && styles.state.active,
      style as StyleProp<TextStyle>,
    ]
    if (href && RouterLink) {
      return (
        <RouterLink
          href={href}
          ref={ref}
          nativeID={id}
          testID={testId}
          accessibilityRole="link"
          accessibilityState={{ selected: active }}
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
        accessibilityRole={href ? "link" : "text"}
        accessibilityState={active ? { selected: true } : undefined}
        onPress={
          href
            ? () => {
                void Linking.openURL(href)
              }
            : undefined
        }
        style={textStyle}
      >
        {children}
      </Text>
    )
  }
)
BreadcrumbItem.displayName = "BreadcrumbItem"
