import { ComponentName } from '@/components/enumsComponentsName'
import { StatesContext } from '@/context/providerStates'
import { getTypographyBoldStyle, TypographyBold } from '@/objects/Typography/TypographyBold'
import { setTypographyAlign } from '@/objects/Typography/TypographyAlign'
import { setTypographyColor } from '@/objects/Typography/TypographyColor'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef, useContext } from 'react'
import { Text as TextNative, TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Skeleton } from '@/components/skeleton'
import { TitleLevels } from '@/components/title/TitleEnum'
import { TitleNativeRef, TitleProps } from '@/components/title/TitleProps'

/**
 * Title Component
 * Heading text with a size level, optional subtitle or overline style, and optional click handling.
 * @param children {ReactNode} Title content
 * @param level {TitleLevels} Title size (ONE|TWO|THREE|FOUR|FIVE|SIX, 1 to 6). Default: Web ONE; Native none (16px, semibold).
 * @param inverted {boolean} Displays the title in white
 * @param typo {TypographyColor|TypographyTransform|TypographyBold|TypographyAlign|string[]|string} Typography variant(s); Native applies only color and alignment
 * @param skeleton {boolean} Displays the title as a loading skeleton
 * @param subtitle {boolean} Renders the title as a subtitle (Native: colored, only when no level is set)
 * @param overline {boolean} Renders the title as an overline (Native: colored and uppercase, only when no level is set)
 * @param style {Object} Additional inline styles
 * @param onClick {(event?: OnClickEvent) => void} Called on click (Native: on press); the event may be undefined.
 * @param accessibilityLabel {string} Accessibility label (Web: aria-label; Native: defaults to the children when they are a string)
 * @param testId {string} Test id for test integration (Web: data-testid; Native: testID and nativeID)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {TitleMarkup} HTML tag (H1|H2|H3|H4|H5|H6|P|SPAN|DIV). Default: p.
 * @param marginless {boolean} Removes the margin
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const Title = forwardRef<TitleNativeRef, TitleProps>(({
  children,
  level,
  style,
  inverted,
  typo,
  onClick,
  skeleton,
  accessibilityLabel,
  subtitle,
  overline,
  testId,
  ...others
}, ref): JSX.Element => {
  const statesContext = useContext(StatesContext)
  const color = setTypographyColor(typo, inverted || statesContext.inverted, skeleton)
  const colorOverline = getColorStyle(TrilogyColor.MAIN)

  const fontFamily =
    level && [TitleLevels.ONE, TitleLevels.TWO].includes(level)
      ? TypographyBold.TEXT_WEIGHT_BOLD
      : TypographyBold.TEXT_WEIGHT_SEMIBOLD

  const titlesLevels = () => {
    switch (level) {
      case TitleLevels.ONE:
        return 28
      case TitleLevels.TWO:
        return 24
      case TitleLevels.THREE:
        return 22
      case TitleLevels.FOUR:
        return 20
      case TitleLevels.FIVE:
        return 18
      case TitleLevels.SIX:
        return 16
      default:
        return 16
    }
  }

  const getAlignSelf = () => {
    switch (true) {
      case setTypographyAlign(typo) === 'left':
        return 'flex-start'
      case setTypographyAlign(typo) === 'center':
        return 'center'
      case setTypographyAlign(typo) === 'right':
        return 'flex-end'
      default:
        return 'flex-start'
    }
  }

  const styles = memoStyles({
    text: {
      fontFamily: getTypographyBoldStyle(fontFamily),
      fontSize: titlesLevels(),
      color: ((overline || subtitle) && !level && colorOverline) || color,
      textAlign: setTypographyAlign(typo),
      textTransform: overline && !level ? 'uppercase' : undefined,
      alignSelf: getAlignSelf(),
    },
    skeleton: {
      minWidth: 10,
      alignSelf: getAlignSelf(),
      borderRadius: 5,
      borderWidth: 0.1,
      borderColor: getColorStyle(TrilogyColor.NEUTRAL_FADE),
      overflow: 'hidden',
      height: titlesLevels(),
    },
  })

  const titleAccessibilityLabel = accessibilityLabel
    ? accessibilityLabel
    : typeof children === 'string'
    ? children
    : undefined

  let titleView = (
    <TextNative
      ref={ref}
      maxFontSizeMultiplier={1.3}
      accessible={!!titleAccessibilityLabel}
      accessibilityLabel={titleAccessibilityLabel}
      testID={testId}
      nativeID={testId}
      style={[styles.text, style]}
      {...others}
    >
      {children}
    </TextNative>
  )

  if (skeleton) {
    titleView = (
      <Skeleton
        style={styles.skeleton}
        height={titlesLevels()}
        borderRadius={5}
      >
        {titleView}
      </Skeleton>
    )
  }

  return onClick ? (
    <TouchableOpacity onPress={onClick} activeOpacity={0.85}>
      {titleView}
    </TouchableOpacity>
  ) : (
    titleView
  )
})

Title.displayName = ComponentName.Title

export default Title
