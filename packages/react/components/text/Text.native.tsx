import { ComponentName } from '@/components/enumsComponentsName'
import { StatesContext } from '@/context/providerStates'
import { getTypographyBoldStyle } from '@/objects/Typography/TypographyBold'
import { setTypographyAlign } from '@/objects/Typography/TypographyAlign'
import { setTypographyColor } from '@/objects/Typography/TypographyColor'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useContext, forwardRef } from 'react'
import { Text as TextNative } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Skeleton } from '@/components/skeleton'
import { TextLevels, TextLevelValues } from '@/components/text/TextEnum'
import { TextNativeRef, TextProps } from '@/components/text/TextProps'

/**
 * Text Component
 * Typographic element that displays text with size, color, weight and alignment options.
 * @param children {ReactNode} Content of the text.
 * @param level {TextLevels | TextLevelValues} Size level (1|2|3|4). Native: font size 16|14|12|10, default 14.
 * @param typo {TypographyColor | TypographyTransform | TypographyBold | TypographyAlign | Array<string>} Typography value(s) for color, weight, alignment and transform. Web: applied as CSS classes. Native: color, weight (medium|semibold|bold) and alignment only.
 * @param inverted {boolean} Inverted (white) text color. Native: also inherited from the inverted state of the provider.
 * @param skeleton {boolean} Displays the text as a loading skeleton.
 * @param numberOfLines {number} Maximum number of lines before the text is truncated with an ellipsis. Native: default 0 (no limit).
 * @param style {Record<string, any>} Inline style. Web: replaces the line clamp style set by `numberOfLines`. Native: merged after the default text style.
 * @param accessibilityLabel {string} Accessibility label. Web: set as `aria-label`. Native: defaults to the children when they are a string.
 * @param testId {string} Test id. Web: `data-testid`. Native: forwarded as `testID` and `nativeID`.
 * @param id {string} Id of the text element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {TextMarkup | TextMarkupValues} HTML element used to render the text (P|SPAN). Default: `p`.
 * @param marginless {boolean} Removes the margin after the text.
 * @param className {string} Additional CSS classes on the text element.
 */
const Text = forwardRef<TextNativeRef, TextProps>(({
  children,
  level,
  style,
  inverted,
  typo,
  skeleton,
  accessibilityLabel,
  testId,
  numberOfLines = 0,
  ...others
}, ref): JSX.Element => {
  const statesContext = useContext(StatesContext)
  const textLevels = (level: TextLevels | TextLevelValues) => {
    return (
      (level && level == TextLevels.ONE && 16) ||
      (level && level == TextLevels.TWO && 14) ||
      (level && level == TextLevels.THREE && 12) ||
      (level && level == TextLevels.FOUR && 10) ||
      14
    )
  }

  const styles = memoStyles({
    text: {
      fontFamily: getTypographyBoldStyle(typo),
      fontSize: textLevels(level as TextLevels | TextLevelValues),
      color: setTypographyColor(typo, inverted || statesContext.inverted, skeleton),
      textAlign: setTypographyAlign(typo),
      lineHeight: textLevels(level as TextLevels | TextLevelValues) * 1.2,
      textDecorationLine: 'none',
      alignSelf:
        (setTypographyAlign(typo) === 'left' && 'flex-start') ||
        (setTypographyAlign(typo) === 'center' && 'center') ||
        (setTypographyAlign(typo) === 'right' && 'flex-end') ||
        'flex-start',
    },
    skeleton: {
      minWidth: 10,
      alignSelf:
        (setTypographyAlign(typo) === 'left' && 'flex-start') ||
        (setTypographyAlign(typo) === 'center' && 'center') ||
        (setTypographyAlign(typo) === 'right' && 'flex-end') ||
        'flex-start',

      borderRadius:
        (level && level == TextLevels.ONE && 7) ||
        (level && level == TextLevels.TWO && 7) ||
        (level && level == TextLevels.THREE && 5) ||
        3,
      borderWidth: 0.1,
      borderColor: getColorStyle(TrilogyColor.NEUTRAL_FADE),
      overflow: 'hidden',
      height: textLevels(level as TextLevels | TextLevelValues),
    },
  })
  const textAccessibilityLabel = accessibilityLabel
    ? accessibilityLabel
    : typeof children === 'string'
    ? children
    : undefined

  let textView: JSX.Element = (
    <TextNative
      ref={ref}
      numberOfLines={numberOfLines}
      ellipsizeMode='tail'
      maxFontSizeMultiplier={1.3}
      accessible={!!textAccessibilityLabel}
      accessibilityLabel={textAccessibilityLabel}
      testID={testId}
      nativeID={testId}
      style={[styles.text, style]}
      {...others}
    >
      {children}
    </TextNative>
  )

  if (skeleton) {
    textView = (
      <Skeleton
        style={styles.skeleton}
        height={textLevels(level as TextLevels | TextLevelValues)}
        borderRadius={
          (level && level == TextLevels.ONE && 7) ||
          (level && level == TextLevels.TWO && 7) ||
          (level && level == TextLevels.THREE && 5) ||
          3
        }
      >
        {textView}
      </Skeleton>
    )
  }
  return textView
})

Text.displayName = ComponentName.Text

export default Text
