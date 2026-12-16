import { useState, forwardRef } from 'react'
import { ImageBackground, TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Box } from '@/components/box'
import { ComponentName } from '@/components/enumsComponentsName'
import { HeroNativeRef, HeroProps } from '@/components/hero/HeroProps'
import { StatesContext } from '@/context/providerStates'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'

/**
 * Hero Component
 * Banner section with a background color or image, optionally overlapped by other components.
 * @param children {ReactNode} Hero content
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color. Native: takes precedence over `backgroundSrc`.
 * @param backgroundSrc {string} Background image source (url on Web; uri on Native, a `require` number is also accepted)
 * @param inverted {boolean} Inverted style (`is-inverted` class on Web; inverted state for the children on Native, only with `backgroundColor`)
 * @param overlap {ReactNode[] | boolean} Overlapping components (Native: up to two elements rendered over the bottom edge, give each a key). Web: only adds the `is-overlapped` class, the elements are not rendered.
 * @param onClick {(e?: OnClickEvent) => void} Called on click (press on Native)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param backgroundHeight {BackgroundHeight} Hero height (SMALL=100|MEDIUM=150|LARGE=200|HUGE=300), also used to position the overlap. Default: `auto`, from 150 to 350 high.
 */
const Hero = forwardRef<HeroNativeRef, HeroProps>(
  (
    { children, backgroundSrc, onClick, overlap, inverted, backgroundColor, backgroundHeight, testId, ...others },
    ref,
  ): JSX.Element => {
    const [overlapHeight, setOverlapHeight] = useState<number>(0)
    const [secondOverlapHeight, setSecondOverlapHeight] = useState<number>(0)

    const isSecondOverlap = overlap && Array.isArray(overlap) ? overlap?.length > 1 : false
    const isSecondOverlapNotEmpty = isSecondOverlap && secondOverlapHeight > 0

    const overlapMargin = backgroundHeight ? overlapHeight - backgroundHeight / 2 : overlapHeight - 60
    const marginBottomOverlap = isSecondOverlapNotEmpty ? 70 : 60

    const styles = memoStyles({
      hero: {
        width: '100%',
        minHeight: 150,
        maxHeight: 350,
        height: backgroundHeight ? backgroundHeight : 'auto',
      },
      content: {
        paddingLeft: 15,
        marginBottom: overlap ? marginBottomOverlap : 0,
      },
      background: {
        backgroundColor: backgroundColor ? getColorStyle(backgroundColor) : getColorStyle(TrilogyColor.BACKGROUND),
      },
      overlap: {
        width: '100%',
        position: 'absolute',
        top: isSecondOverlapNotEmpty ? -40 : backgroundHeight ? backgroundHeight * (-1 / 2) : -60,
      },
      secondOverlap: {
        position: 'absolute',
        alignSelf: 'center',
        top: secondOverlapHeight * (-1 / 2) - 40,
        width: '100%',
      },
      subOverlap: {
        height: isSecondOverlapNotEmpty ? overlapHeight - 40 : overlapMargin,
      },
    })
    let heroView: JSX.Element

    if (backgroundColor) {
      heroView = (
        <StatesContext.Provider value={{ inverted: !!inverted, active: false, flat: false }}>
          <View style={[styles.background, styles.hero]} testID='background-id'>
            <View style={styles.content}>{children}</View>
          </View>
        </StatesContext.Provider>
      )
    } else {
      heroView = (
        <ImageBackground
          source={typeof backgroundSrc === 'number' ? backgroundSrc : { uri: backgroundSrc }}
          style={styles.hero}
          {...others}
        >
          <View style={styles.content} testID='no-background-id'>
            {children}
          </View>
        </ImageBackground>
      )
    }

    let overlapView: JSX.Element

    if (isSecondOverlap) {
      overlapView = (
        <View style={styles.subOverlap}>
          <View
            style={styles.overlap}
            onLayout={(event) => {
              const { height } = event.nativeEvent.layout
              setOverlapHeight(height)
            }}
          >
            <Box backgroundColor={TrilogyColor.NEUTRAL_FADE}>
              <View style={{ marginBottom: secondOverlapHeight / 2 }} />
              {overlap && typeof overlap !== 'boolean' ? overlap[0] : null}
            </Box>
          </View>
          <View
            style={styles.secondOverlap}
            onLayout={(event) => {
              const { height } = event.nativeEvent.layout
              setSecondOverlapHeight(height)
            }}
          >
            {overlap && typeof overlap !== 'boolean' ? overlap[1] : null}
          </View>
        </View>
      )
    } else {
      overlapView = (
        <View style={styles.subOverlap}>
          <View
            style={styles.overlap}
            onLayout={(event) => {
              const { height } = event.nativeEvent.layout
              setOverlapHeight(height)
            }}
          >
            {overlap && typeof overlap !== 'boolean' ? overlap[0] : null}
          </View>
        </View>
      )
    }

    return onClick ? (
      <View testID={testId} ref={ref}>
        <TouchableOpacity onPress={onClick} activeOpacity={0.85}>
          {heroView}
        </TouchableOpacity>
      </View>
    ) : (
      <View testID={testId} ref={ref} style={{ width: '100%' }}>
        {heroView}
        {overlapView}
      </View>
    )
  },
)

Hero.displayName = ComponentName.Hero

export default Hero
