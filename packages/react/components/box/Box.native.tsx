import { BoxNativeRef, BoxProps } from '@/components/box/BoxProps'
import { BoxContext } from '@/components/box/context/boxContext'
import { ComponentName } from '@/components/enumsComponentsName'
import { StatesContext } from '@/context/providerStates'
import { getColorStyle, TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { getRadius, Radius } from '@/objects/facets/Radius'
import { Ref, forwardRef } from 'react'
import { ImageBackground, Platform, TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Skeleton } from '@/components/skeleton'

/**
 * Box Component
 * Surface that groups related content, optionally clickable, usually composed of BoxHeader, BoxContent and BoxFooter.
 * @param children {ReactNode} Box content.
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the box.
 * @param backgroundSrc {string} Source of the background image.
 * @param inverted {boolean} Applies the inverted color scheme to the box.
 * @param highlighted {TrilogyColor | TrilogyColorValues} Adds a left highlight border with the given color.
 * @param shadowless {boolean} Removes the box shadow.
 * @param flat {boolean} Flat box: removes the shadow and adds a plain border.
 * @param active {boolean} Marks the box as active (highlighted border). Native also shifts the header up to cover the border.
 * @param radius {Radius | `${Radius}`} Border radius (xs|sm|md|lg|full). Web: no radius class when unset. Native: default `lg`.
 * @param padding {Padding | `${Padding}`} Inner padding (none|xxs|xs|sm|md|lg|xl|xxl|xxxl). Web: applied as a class on the box. Native: shared with BoxHeader, BoxContent and BoxFooter, default `md`.
 * @param headerOffset {boolean} Offsets the box so its header overlaps above it.
 * @param fullheight {boolean} Box takes the full height of its container.
 * @param skeleton {boolean} Shows a loading skeleton. Native renders a Skeleton around the children instead of the box.
 * @param onClick {(event?: OnClickEvent) => void} Called on press; makes the box interactive (pointer cursor on Web, touchable on Native).
 * @param accessibilityLabel {string} Has no effect: it is not forwarded to the rendered element on either platform.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native (default `NotSpecified`).
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Link href, renders the box as an anchor.
 * @param blank {boolean} Opens the link in a new tab when `href` is set.
 * @param id {string} Custom id attribute.
 * @param className {string} Additional CSS classes.
 */
const Box = forwardRef<BoxNativeRef, BoxProps>(
  (
    {
      children,
      onClick,
      skeleton,
      highlighted,
      shadowless,
      backgroundColor,
      backgroundSrc,
      inverted,
      flat,
      headerOffset,
      fullheight,
      active,
      testId,
      radius,
      padding,
      ...others
    },
    ref,
  ): JSX.Element => {
    const colorBgc = getColorStyle(TrilogyColor.BACKGROUND)
    const boxRadius = getRadius(radius ?? Radius.LG)

    const styles = memoStyles({
      box: {
        width: '100%',
        backgroundColor: backgroundColor ? getColorStyle(backgroundColor) : colorBgc,
        borderRadius: boxRadius,
        justifyContent: 'flex-start',
        position: 'relative',
        borderStyle: flat ? 'solid' : undefined,
        borderWidth: (flat && 1) || (active && 2) || 0,
        borderColor: active ? getColorStyle(TrilogyColor.MAIN) : getColorStyle(TrilogyColor.STROKE_FADE),
        marginTop: headerOffset ? 35 : 0,
        flex: fullheight ? 1 : 0,
        borderLeftWidth: highlighted ? 4 : undefined,
        borderLeftColor: highlighted ? getColorStyle(highlighted as TrilogyColor | TrilogyColorValues) : undefined,
      },
      shadow: shadowless
        ? {}
        : {
            shadowColor: Platform.OS === 'android' ? 'rgba(0, 0, 0, 0.67)' : '#000',
            shadowOffset: {
              width: 0,
              height: 1.3,
            },
            shadowOpacity: 0.15,
            shadowRadius: 2.4,
            elevation: 4,
          },
      skeleton: {
        width: '100%',
        minHeight: 50,
        backgroundColor: getColorStyle(TrilogyColor.NEUTRAL_FADE),
        overflow: 'hidden',
        borderRadius: boxRadius,
      },
      boxImage: {
        width: '100%',
        minHeight: 100,
        maxHeight: 300,
        height: 'auto',
      },
    })

    const boxTestId = testId ?? 'NotSpecified'

    const BoxSkeleton = () => (
      <Skeleton style={styles.skeleton} width='100%' height={50} borderRadius={boxRadius} testID='skeleton'>
        {children}
      </Skeleton>
    )

    if (skeleton) {
      return <BoxSkeleton />
    }

    if (onClick) {
      return (
        <BoxContext.Provider
          value={{
            fullHeight: fullheight || false,
            padding: padding,
          }}
        >
          <View style={[styles.box, !flat && styles.shadow, (others as any)?.style]}>
            <TouchableOpacity
              ref={ref as Ref<TouchableOpacity>}
              onPress={(e?: unknown) => onClick?.(e)}
              testID={boxTestId}
              style={{
                overflow: 'hidden',
                borderRadius: boxRadius,
                borderTopLeftRadius: boxRadius - (highlighted ? 2.5 : 0),
                borderBottomLeftRadius: boxRadius - (highlighted ? 2.5 : 0),
              }}
            >
              {backgroundSrc ? (
                <ImageBackground
                  imageStyle={{ borderRadius: boxRadius }}
                  style={styles.boxImage}
                  source={typeof backgroundSrc === 'number' ? backgroundSrc : { uri: backgroundSrc }}
                >
                  <StatesContext.Provider value={{ inverted: !!inverted, active: !!active, flat: !!flat }}>
                    {children}
                  </StatesContext.Provider>
                </ImageBackground>
              ) : (
                <>
                  <StatesContext.Provider value={{ inverted: !!inverted, active: !!active, flat: !!flat }}>
                    {children}
                  </StatesContext.Provider>
                </>
              )}
            </TouchableOpacity>
          </View>
        </BoxContext.Provider>
      )
    }

    return (
      <BoxContext.Provider
        value={{
          fullHeight: fullheight || false,
          padding: padding,
        }}
      >
        <View style={[styles.box, !flat && styles.shadow, (others as any)?.style]}>
          <View
            ref={ref as Ref<View>}
            testID={boxTestId}
            style={{
              overflow: 'hidden',
              borderRadius: boxRadius,
              borderTopLeftRadius: boxRadius - (highlighted ? 2.5 : 0),
              borderBottomLeftRadius: boxRadius - (highlighted ? 2.5 : 0),
            }}
          >
            {backgroundSrc ? (
              <ImageBackground
                imageStyle={{ borderRadius: boxRadius }}
                style={styles.boxImage}
                source={typeof backgroundSrc === 'number' ? backgroundSrc : { uri: backgroundSrc }}
              >
                <StatesContext.Provider value={{ inverted: !!inverted, active: !!active, flat: !!flat }}>
                  {children}
                </StatesContext.Provider>
              </ImageBackground>
            ) : (
              <StatesContext.Provider value={{ inverted: !!inverted, active: !!active, flat: !!flat }}>
                {children}
              </StatesContext.Provider>
            )}
          </View>
        </View>
      </BoxContext.Provider>
    )
  },
)

Box.displayName = ComponentName.Box
export default Box
