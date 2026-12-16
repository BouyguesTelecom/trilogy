import { CardContext } from '@/components/card/Card.native'
import { ComponentName } from '@/components/enumsComponentsName'
import { useContext, useEffect, useState, forwardRef } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { CardImageNativeRef, CardImageProps } from '@/components/card/image/CardImageProps'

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
const CardImage = forwardRef<CardImageNativeRef, CardImageProps>(
  ({ src, size, alt, onClick, contain, ...others }, ref): JSX.Element => {
    const { horizontal } = useContext(CardContext)
    const maxSize = horizontal ? '50%' : '100%'
    const [ratio, setRatio] = useState(1)

    const styles = memoStyles({
      cardImage: {
        width: size ? `${size}0%` : maxSize,
        aspectRatio: horizontal ? undefined : ratio,
        alignSelf: contain ? 'flex-end' : 'auto',
        marginBottom: 0,
        height: horizontal ? 'auto' : undefined,
      },
    })

    useEffect(() => {
      if (!horizontal) {
        typeof src === 'string'
          ? Image.getSize(
              src,
              (w, h) => {
                h && setRatio(w / h)
              },
              () => setRatio(1),
            )
          : setRatio(1)
      }
    }, [src, horizontal])

    const image = (
      <Image
        ref={ref}
        resizeMode={contain ? 'contain' : 'cover'}
        accessibilityLabel={alt}
        style={styles.cardImage}
        source={typeof src === 'number' ? src : { uri: src }}
        {...others}
      />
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

CardImage.displayName = ComponentName.CardImage

export default CardImage
