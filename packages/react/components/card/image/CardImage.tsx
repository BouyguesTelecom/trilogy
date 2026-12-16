import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { CardImageProps, CardImageRef } from '@/components/card/image/CardImageProps'

/**
 * CardImage Component
 * Image of a Card.
 * @param src {string | number} Image source. Web: only strings are used (a number renders an empty source). Native: URL string or `require` asset number.
 * @param alt {string} Alternative text of the image. Web: default empty string. Native: used as the accessibility label.
 * @param size {CardImageSize | CardImageSizeValues} Image width in a horizontal card (1|2|3|4). Web: applies the `is-<size>` class. Native: width of `size` x 10% of the card.
 * @param onClick {(event?: OnClickEvent) => void} Called on click or press of the image. Web: also stops the event propagation.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id applied as `data-testid`.
 * @param id {string} Custom id attribute.
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param contain {boolean} Resizes the image with `contain` mode instead of `cover` and aligns it to the end.
 */
const CardImage = forwardRef<CardImageRef, CardImageProps>(
  ({ src, alt = '', className, id, size, onClick, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('card-image', size && is(`${size}`), className))

    return (
      <div
        data-testid={testId}
        ref={ref}
        id={id}
        onClick={(e) => {

          onClick?.(e)
          e.stopPropagation()
        }}
        className={classes}
      >
        <figure className={hashClass(styled, clsx('image'))} {...others}>
          <img {...{ src: typeof src === 'string' ? src : '' }} alt={alt} />
        </figure>
      </div>
    )
  },
)

CardImage.displayName = ComponentName.CardImage
export default CardImage
