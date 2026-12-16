import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getJustifiedClassName } from '@/objects/facets/Justifiable'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { CSSProperties, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { ImageProps, ImageRef } from '@/components/image/ImageProps'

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
const Image = forwardRef<ImageRef, ImageProps>(
  (
    { src, alt = '', className, id, circled, width, height, onClick, radius, align, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('image', className, align && is(getJustifiedClassName(align))))

    const styles: CSSProperties | any = {
      image: {
        width: width,
        height: height,
      },
    }

    return (
      <figure
        data-testid={testId}
        ref={ref}
        id={id}
        onClick={(e) => {
          onClick?.(e)
          e.stopPropagation()
        }}
        className={classes}
        {...others}
      >
        <img
          style={styles.image}
          className={hashClass(styled, clsx(radius && has(`border-radius-${radius}`), circled ? is('circled') : ''))}
          src={typeof src === 'string' ? src : ''}
          alt={alt}
        />
      </figure>
    )
  },
)

Image.displayName = ComponentName.Image
export default Image
