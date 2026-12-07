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
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./breadcrumb.styles.native"
import type { BreadcrumbProps } from "./breadcrumb.types"

export type BreadcrumbNativeRef = ComponentRef<typeof View>

const styles = StyleSheet.create({
  view: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  separatorView: { flexShrink: 0 },
})
/**
 * Breadcrumb navigation.
 * @param children {ReactNode} Ordered breadcrumb items
 * @param separator {ReactNode} Decorative separator between items; defaults to `›`, or null to hide it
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
  (
    {
      children,
      separator = "›",
      accessibilityLabel = "Breadcrumb",
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()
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
            {index > 0 && separator != null && separator !== false && (
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={styles.separatorView}
              >
                {typeof separator === "string" ||
                typeof separator === "number" ? (
                  <Text style={themedStyles.default[mode].separatorText}>
                    {separator}
                  </Text>
                ) : (
                  separator
                )}
              </View>
            )}
            {child}
          </Fragment>
        )),
      [children, separator, mode]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        role="navigation"
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles.default[mode].view,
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
