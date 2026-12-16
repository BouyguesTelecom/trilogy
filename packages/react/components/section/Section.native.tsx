import { ComponentName } from '@/components/enumsComponentsName'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef } from 'react'
import { ImageBackground, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { SectionNativeRef, SectionProps } from '@/components/section/SectionProps'

/**
 * Section Component
 * Manages the main margins of the page and takes up all the available width.
 * @param children {ReactElementsWithNoText} Section content (no raw text)
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the section. Native default: the theme background color
 * @param backgroundSrc {string} Source of the background image
 * @param style {Styles} Inline style merged on the root element; on Web it overrides the `backgroundImage` set by `backgroundSrc`
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param inverted {boolean} Inverts the section colors
 * @param skeleton {boolean} Displays the loading skeleton state
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Section = forwardRef<SectionNativeRef, SectionProps>(({ backgroundColor, backgroundSrc, children, style, ...others }, ref): JSX.Element => {
  const colorBgc = getColorStyle(TrilogyColor.BACKGROUND)

  const styles = memoStyles({
    container: {
      backgroundColor: backgroundSrc ? undefined : backgroundColor ? getColorStyle(backgroundColor) : colorBgc,
      paddingVertical: 32,
      paddingHorizontal: 24,
    },
  })

  if (backgroundSrc) {
    return (
      <ImageBackground
        resizeMode='cover'
        source={typeof backgroundSrc === 'number' ? backgroundSrc : { uri: backgroundSrc }}
      >
        <View ref={ref} style={[styles.container, style]} {...others}>
          {children}
        </View>
      </ImageBackground>
    )
  }

  return (
    <View ref={ref} style={[styles.container, style]} {...others}>
      {children}
    </View>
  )
})

Section.displayName = ComponentName.Section
export default Section
