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
import { getConsumerTheme } from "@/utils/getConsumerTheme.native"
import { getTextColorFromBackground } from "@/utils/getTextColorFromBackground"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { styles, themedStyles } from "./sticker.styles.native"
import { StickerSize, type StickerProps } from "./sticker.types"

export type StickerNativeRef = ComponentRef<typeof View>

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
    const { mode, theme } = useTrilogyContext()
    const colors = getConsumerTheme(theme).colors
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
                themedStyles[theme][mode].baseText,
                size === StickerSize.small
                  ? themedStyles[theme][mode].sizeSmallText
                  : themedStyles[theme][mode].sizeDefaultText,
                textColor === "inverse"
                  ? themedStyles[theme][mode].textColorInverse
                  : themedStyles[theme][mode].textColorPrimary,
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
          themedStyles[theme][mode].baseView,
          size === StickerSize.small
            ? themedStyles[theme][mode].sizeSmallView
            : themedStyles[theme][mode].sizeDefaultView,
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
