import {
  Children,
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { getBackgroundThemeKey } from "@/utils/getBackgroundThemeKey"
import { getTextColorFromBackground } from "@/utils/getTextColorFromBackground"
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./badge.styles.native"
import { BadgePlacement, BadgeSize, type BadgeProps } from "./badge.types"

export type BadgeNativeRef = ComponentRef<typeof View>

const styles = StyleSheet.create({
  baseContainer: { alignSelf: "flex-start" },
  baseView: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  anchorTopLeft: {
    position: "absolute",
    top: 0,
    left: 0,
    transform: [{ translateX: "-25%" }, { translateY: "-25%" }],
  },
  anchorTopRight: {
    position: "absolute",
    top: 0,
    right: 0,
    transform: [{ translateX: "25%" }, { translateY: "-25%" }],
  },
  anchorBottomLeft: {
    position: "absolute",
    bottom: 0,
    left: 0,
    transform: [{ translateX: "-25%" }, { translateY: "25%" }],
  },
  anchorBottomRight: {
    position: "absolute",
    bottom: 0,
    right: 0,
    transform: [{ translateX: "25%" }, { translateY: "25%" }],
  },
})
/** Badge Component.
 * @param children {ReactNode} Optional element to wrap and decorate with the badge
 * @param label {ReactNode} Content displayed inside the badge
 * @param placement {BadgePlacement | `${BadgePlacement}`} Corner when wrapping content; defaults to `top-right`
 * @param size {BadgeSize} Fixed size: `default` (24px high) or `small` (16px high); defaults to `default`
 * @param background {BackgroundColors} Semantic background color; defaults to `secondary`; the text is the default color on a light background, white otherwise
 * @param onClick {(event: ClickEvent) => void} Called with the original press event when the badge is activated
 * @param accessibilityLabel {string} Accessible name, especially for icon-only interactive badges
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Badge: ForwardRefExoticComponent<
  PropsWithChildren<BadgeProps> & RefAttributes<BadgeNativeRef>
> = forwardRef<BadgeNativeRef, PropsWithChildren<BadgeProps>>(
  (
    {
      children,
      label,
      placement = BadgePlacement.topRight,
      size = BadgeSize.default,
      background = "secondary",
      onClick,
      accessibilityLabel,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { colors, mode } = useTrilogyContext()
    const backgroundColor = colors[mode][getBackgroundThemeKey(background)]
    const textColor = getTextColorFromBackground(backgroundColor)
    const backgroundStyle = useMemo(
      () => ({ backgroundColor }),
      [backgroundColor]
    )
    const content = useMemo(
      () =>
        Children.map(label, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text
              numberOfLines={1}
              style={[
                themedStyles.default[mode].baseText,
                themedStyles.default[mode][`${size}Text`],
                themedStyles.default[mode][`${textColor}Text`],
              ]}
            >
              {child}
            </Text>
          ) : (
            child
          )
        ),
      [label, size, mode, textColor]
    )
    const wrappedContent = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text>{child}</Text>
          ) : (
            child
          )
        ),
      [children]
    )
    const badge = onClick ? (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={children == null ? testId : undefined}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onClick as unknown as (event: GestureResponderEvent) => void}
        style={[
          themedStyles.default[mode].baseView,
          styles.baseView,
          themedStyles.default[mode][`${size}View`],
          backgroundStyle,
          children != null &&
            placement === BadgePlacement.topLeft &&
            styles.anchorTopLeft,
          children != null &&
            placement === BadgePlacement.topRight &&
            styles.anchorTopRight,
          children != null &&
            placement === BadgePlacement.bottomLeft &&
            styles.anchorBottomLeft,
          children != null &&
            placement === BadgePlacement.bottomRight &&
            styles.anchorBottomRight,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </Pressable>
    ) : (
      <View
        ref={ref}
        nativeID={id}
        testID={children == null ? testId : undefined}
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles.default[mode].baseView,
          styles.baseView,
          themedStyles.default[mode][`${size}View`],
          backgroundStyle,
          children != null &&
            placement === BadgePlacement.topLeft &&
            styles.anchorTopLeft,
          children != null &&
            placement === BadgePlacement.topRight &&
            styles.anchorTopRight,
          children != null &&
            placement === BadgePlacement.bottomLeft &&
            styles.anchorBottomLeft,
          children != null &&
            placement === BadgePlacement.bottomRight &&
            styles.anchorBottomRight,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
    return children == null ? (
      badge
    ) : (
      <View testID={testId} style={styles.baseContainer}>
        {wrappedContent}
        {badge}
      </View>
    )
  }
)
Badge.displayName = "Badge"
