import {
  Children,
  forwardRef,
  Fragment,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { getConsumerTheme } from "@/utils/getConsumerTheme.native"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { styles, themedStyles } from "./breadcrumb.styles.native"
import type { BreadcrumbProps } from "./breadcrumb.types"

export type BreadcrumbNativeRef = ComponentRef<typeof View>

/**
 * Breadcrumb navigation.
 * @param children {ReactNode} Ordered breadcrumb items
 * @param accessibilityLabel {string} Navigation landmark name; defaults to `Breadcrumb`
 * @param id {string} Navigation identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Breadcrumb: ForwardRefExoticComponent<
  PropsWithChildren<BreadcrumbProps> & RefAttributes<BreadcrumbNativeRef>
> = forwardRef<BreadcrumbNativeRef, PropsWithChildren<BreadcrumbProps>>(
  ({ children, accessibilityLabel = "Breadcrumb", id, testId, style }, ref) => {
    const { mode, theme } = useTrilogyContext()
    const { icons, iconSizes, colors } = getConsumerTheme(theme)
    const SeparatorIcon = icons.breadcrumbSeparator
    const iconColor = useMemo(
      () => colors[mode]["colorPrimary"],
      [mode, colors]
    )

    const content = useMemo(
      () =>
        Children.toArray(children).map((child, index) => (
          <Fragment
            key={
              child && typeof child === "object" && "key" in child
                ? child.key
                : index
            }
          >
            {index > 0 && (
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={styles.separatorView}
              >
                <SeparatorIcon
                  size={iconSizes.iconSizeSm}
                  strokeWidth={2}
                  color={iconColor}
                />
              </View>
            )}
            {child}
          </Fragment>
        )),
      [children, iconSizes, iconColor, SeparatorIcon]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        role="navigation"
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles[theme][mode].view,
          styles.view,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
  }
)
Breadcrumb.displayName = "Breadcrumb"
