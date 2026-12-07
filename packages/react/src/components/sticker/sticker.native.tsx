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
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./sticker.styles.native"
import { StickerSize, type StickerProps } from "./sticker.types"

export type StickerNativeRef = ComponentRef<typeof View>

const styles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
})
/** Sticker Component.
 * @param children {ReactNode} Short content: text, optionally with an icon; never wraps
 * @param size {StickerSize} Fixed size: `default` (32px high) or `small` (24px high); defaults to `default`
 * @param background {BackgroundColors} Semantic background color; defaults to `secondary`; the text is the default color on a light background, white otherwise
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Sticker: ForwardRefExoticComponent<
  PropsWithChildren<StickerProps> & RefAttributes<StickerNativeRef>
> = forwardRef<StickerNativeRef, PropsWithChildren<StickerProps>>(
  (
    {
      children,
      size = StickerSize.default,
      background = "secondary",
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
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text
              numberOfLines={1}
              style={[
                themedStyles.default[mode].baseText,
                size === StickerSize.small
                  ? themedStyles.default[mode].sizeSmallText
                  : themedStyles.default[mode].sizeDefaultText,
                textColor === "inverse"
                  ? themedStyles.default[mode].textColorInverse
                  : themedStyles.default[mode].textColorPrimary,
              ]}
            >
              {child}
            </Text>
          ) : (
            child
          )
        ),
      [children, mode, size, textColor]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          styles.base,
          themedStyles.default[mode].baseView,
          size === StickerSize.small
            ? themedStyles.default[mode].sizeSmallView
            : themedStyles.default[mode].sizeDefaultView,
          backgroundStyle,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </View>
    )
  }
)
Sticker.displayName = "Sticker"
