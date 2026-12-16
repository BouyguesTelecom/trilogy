import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { Image as ImageNative, TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { ImageCache, ImageNativeRef, ImageProps } from '@/components/image/ImageProps'

/**
 * Image Component
 * Displays an image, optionally circled and clickable.
 * @param src {string | number} Image source. Native: a url or a `require` number. Web: only a url string, a number renders an empty source.
 * @param alt {string} Alternative text. Default: empty string. Native: also used as `accessibilityLabel`.
 * @param width {DimensionValue | number} Image width (number for px, string for %). Native default: `100%`.
 * @param height {DimensionValue | number} Image height (number for px, string for %). Native default: `100%`.
 * @param circled {boolean} Displays the image as a circle
 * @param onClick {(e?: OnClickEvent) => void} Called on click (press on Native). Web: the click event does not propagate to parents.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute
 * @param verticalAlign {Alignable | AlignableValues | Align | AlignValues} Declared by `AlignableProps` but not read by Image: no effect.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param radius {RadiusValues} Image border radius size (SMALL|MEDIUM|LARGE values `small|medium|large`)
 * @param align {Alignable | AlignableValues | Align | AlignValues} Horizontal alignment of the image (CENTER|START|END, plus deprecated ALIGNED_* values). Default: START.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param cache {ImageCache} Caching strategy for remote images: `immutable` (force-cache), `cacheOnly` (only-if-cached), `web` (default HTTP cache). Default: `web`.
 */
const Image = forwardRef<ImageNativeRef, ImageProps>(
  ({ src, alt = '', circled, width, height, onClick, cache, testId, ...others }, ref): JSX.Element => {
    const styles = memoStyles({
      image: {
        width: width ? width : '100%',
        height: height ? height : '100%',
        borderRadius: circled ? 100 : 0,
        overflow: circled ? 'hidden' : 'visible',
      },
    })

    const getCachePolicy = (
      cacheType?: ImageCache,
    ): 'force-cache' | 'only-if-cached' | 'default' | 'reload' | undefined => {
      switch (cacheType) {
        case 'immutable':
          // Aggressive caching - image never changes, cache indefinitely
          return 'force-cache'
        case 'cacheOnly':
          // Only load from cache, never fetch from network
          return 'only-if-cached'
        case 'web':
        default:
          // Standard web behavior - respect HTTP headers and cache intelligently
          return 'default'
      }
    }

    const imageSource =
      typeof src === 'number'
        ? src
        : {
            uri: src,
            cache: getCachePolicy(cache),
          }

    const image = (
      <ImageNative testID={testId} ref={ref} resizeMode={circled ? undefined : 'contain'} style={styles.image} accessibilityLabel={alt} source={imageSource} {...others} alt={alt} />
    )

    return onClick ? (
      <View>
        <TouchableOpacity onPress={onClick} activeOpacity={0.85}>
          {image}
        </TouchableOpacity>
      </View>
    ) : (
      image
    )
  },
)

Image.displayName = ComponentName.Image

export default Image
