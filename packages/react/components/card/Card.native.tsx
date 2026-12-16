import { ComponentName } from '@/components/enumsComponentsName'
import { StatesContext } from '@/context/providerStates'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { createContext, PropsWithChildren, forwardRef } from 'react'
import { Platform, TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Skeleton } from '@/components/skeleton'
import { CardNativeRef, CardProps } from '@/components/card/CardProps'
import { getRadius, Radius } from '@/objects/facets/Radius'

export const CardContext = createContext({
  floating: false,
  backgroundColor: '',
  horizontal: false,
  reversed: false,
  active: false,
})

/**
 * Card Component
 * Container that groups an image and content, optionally clickable or rendered as a link.
 * @param children {ReactNode} Card content, usually CardImage and CardContent.
 * @param flat {boolean} Flat card: adds a plain border instead of the shadow. Web: no effect when `floating` is set.
 * @param floating {boolean} Floating card: transparent background and no shadow. Web: no effect when `flat` is set.
 * @param horizontal {boolean} Lays out the children in a row. Web also vertically centers them.
 * @param reversed {boolean} Reverses the order of the children. Native: no effect when `horizontal` is set.
 * @param active {boolean} Marks the card as active (highlighted border).
 * @param fullheight {boolean} Card takes the full height of its container.
 * @param radius {Radius | `${Radius}`} Border radius (xs|sm|md|lg|full). Web: no radius class when unset. Native: default `lg`.
 * @param skeleton {boolean} Shows a loading skeleton. Native renders a Skeleton around the children instead of the card.
 * @param onClick {(event?: OnClickEvent) => void} Called on click or press; makes the card interactive. Web: on a link, it also stops the event propagation.
 * @param id {string} Custom id attribute. Native: applied only when none of `horizontal`, `reversed` or `skeleton` is set.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Link href, renders the card as an anchor.
 * @param testId {string} Test id applied as `data-testid`.
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers; applied only when none of `horizontal`, `reversed` or `skeleton` is set.
 */
const Card = forwardRef<CardNativeRef, CardProps>(
  (
    { children, flat, horizontal, floating, onClick, skeleton, reversed, fullheight, active, radius, ...others },
    ref,
  ): JSX.Element => {
    const borderColor = getColorStyle(TrilogyColor.STROKE_FADE)
    const cardRadius = getRadius(radius ?? Radius.LG)

    const styles = memoStyles({
      card: {
        width: '100%',
        minHeight: 100,
        borderWidth: (flat && 1) || (active && 2) || 0,
        borderColor:
          (flat && borderColor) ||
          (active && getColorStyle(TrilogyColor.MAIN)) ||
          (active === false && getColorStyle(TrilogyColor.NEUTRAL)) ||
          'transparent',
        borderRadius: cardRadius,
        flex: fullheight ? 1 : 0,
        overflow: 'hidden',
        backgroundColor: getColorStyle(floating ? 'transparent' : TrilogyColor.BACKGROUND),
      },
      horizontal: {
        flexDirection: 'row',
        maxWidth: '100%',
      },
      shadow: {
        borderRadius: cardRadius,
        backgroundColor: getColorStyle(floating ? 'transparent' : TrilogyColor.BACKGROUND),
        shadowColor: Platform.OS === 'android' ? 'rgba(0, 0, 0, 0.45)' : 'rgba(0,0,0,0.1)',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 4,
        elevation: Platform.OS === 'android' ? 4 : 5,
      },
      skeleton: {
        width: '100%',
        minHeight: 50,
        backgroundColor: getColorStyle(TrilogyColor.NEUTRAL_FADE),
        overflow: 'hidden',
        borderRadius: cardRadius,
      },
      reversed: {
        flexDirection: 'column-reverse',
      },
    })

    const CardSkeleton = () => (
      <Skeleton style={styles.skeleton} width='100%' height={50} borderRadius={cardRadius} testID='skeleton-id'>
        {children}
      </Skeleton>
    )

    const ShadowWrapper = ({ children }: PropsWithChildren) => (
      <View style={[!flat && !floating ? styles.shadow : undefined]}>{children}</View>
    )

    let cardView: JSX.Element

    if (skeleton) {
      return <CardSkeleton />
    }

    if (horizontal) {
      cardView = (
        <View ref={ref} style={[styles.horizontal, styles.card]} testID='card-horizontal'>
          {children}
        </View>
      )
    } else if (reversed) {
      cardView = (
        <View ref={ref} style={[styles.reversed, styles.card]} testID='card-reversed'>
          {children}
        </View>
      )
    } else {
      cardView = (
        <View ref={ref} style={[styles.card]} {...others}>
          {children}
        </View>
      )
    }

    return onClick ? (
      <StatesContext.Provider value={{ inverted: false, active: !!active, flat: !!flat }}>
        <CardContext.Provider
          value={{
            floating: floating || false,
            backgroundColor: 'white',
            horizontal: horizontal || false,
            reversed: reversed || false,
            active: active || false,
          }}
        >
          <View style={{ width: '100%' }}>
            <TouchableOpacity testID='card-click-test' style={{ width: '100%' }} onPress={onClick} activeOpacity={0.85}>
              <ShadowWrapper>{cardView}</ShadowWrapper>
            </TouchableOpacity>
          </View>
        </CardContext.Provider>
      </StatesContext.Provider>
    ) : (
      <StatesContext.Provider value={{ inverted: false, active: !!active, flat: !!flat }}>
        <CardContext.Provider
          value={{
            floating: floating || false,
            backgroundColor: 'white',
            horizontal: horizontal || false,
            reversed: reversed || false,
            active: active || false,
          }}
        >
          <ShadowWrapper>{cardView}</ShadowWrapper>
        </CardContext.Provider>
      </StatesContext.Provider>
    )
  },
)

Card.displayName = ComponentName.Card

export default Card
