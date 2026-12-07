import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import {
  Image,
  StyleSheet,
  type ImageStyle,
  type StyleProp,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { CardOrientation } from "../card.types"
import { useCardOrientation } from "../cardOrientation.native"
import { themedStyles } from "./cardImage.styles.native"
import type { CardImageProps } from "./cardImage.types"
import { useImageRatio } from "./cardImageRatio.native"

export type CardImageNativeRef = ComponentRef<typeof Image>
const styles = StyleSheet.create({
  baseImage: { alignSelf: "stretch" },
  horizontalImage: { flex: 1, minWidth: 0 },
})
/** CardImage Component.
 * @param src {string} Image URI
 * @param alt {string} Accessible description
 * @param aspectRatio {number} Width-to-height ratio; defaults to 2 when vertical and to the image's natural ratio when horizontal
 * @param inset {boolean} Detaches the image from the card edges; defaults to false
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const CardImage: ForwardRefExoticComponent<
  CardImageProps & RefAttributes<CardImageNativeRef>
> = forwardRef<CardImageNativeRef, CardImageProps>(
  ({ src, alt, aspectRatio, inset = false, id, testId, style }, ref) => {
    const { mode } = useTrilogyContext()
    const horizontal = useCardOrientation() === CardOrientation.horizontal
    const naturalRatio = useImageRatio(
      src,
      horizontal && aspectRatio === undefined
    )
    const ratio = aspectRatio ?? (horizontal ? naturalRatio : 2)
    const ratioStyle = useMemo(
      () => (ratio !== undefined ? { aspectRatio: ratio } : undefined),
      [ratio]
    )
    return (
      <Image
        ref={ref}
        nativeID={id}
        testID={testId}
        source={{ uri: src }}
        accessible={!!alt}
        accessibilityLabel={alt || undefined}
        resizeMode="cover"
        style={[
          styles.baseImage,
          horizontal && styles.horizontalImage,
          inset && themedStyles.default[mode].insetImage,
          ratioStyle,
          style as StyleProp<ImageStyle>,
        ]}
      />
    )
  }
)
CardImage.displayName = "CardImage"
