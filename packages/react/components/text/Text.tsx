import { forwardRef } from 'react'
import clsx from 'clsx'
import { TextProps, TextRef } from '@/components/text/TextProps'
import { TextLevels, TextMarkup, TextMarkupValues } from '@/components/text/TextEnum'
import { is } from '@/services/classify'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ComponentName } from '@/components/enumsComponentsName'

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
const Text = forwardRef<TextRef, TextProps>(({
  level,
  markup,
  children,
  className,
  id,
  typo,
  inverted,
  skeleton,
  accessibilityLabel,
  marginless,
  numberOfLines,
  testId,
  ...others
}, ref): JSX.Element => {
  const { styled } = useTrilogyContext()

  const levelText = () => {
    if (level) {
      switch (level) {
        case TextLevels.ONE:
          return is('level-1')
        case TextLevels.TWO:
          return is('level-2')
        case TextLevels.THREE:
          return is('level-3')
        case TextLevels.FOUR:
          return is('level-4')
        default:
          return is(`level-${level}`)
      }
    }
  }

  const classes = hashClass(
    styled,
    clsx(
      'text',
      level && levelText(),
      inverted && is('inverted'),
      typo,
      skeleton && is('loading'),
      marginless && is('marginless'),
      numberOfLines && is('text-ellipsis'),
      className,
    ),
  )

  /**
   * If no markup return p with default level 1
   */
  const isCorrectMarkup = (stringMarkup: TextMarkup | TextMarkupValues) => {
    if (stringMarkup in TextMarkup || Object.values(TextMarkup).includes(stringMarkup as TextMarkup)) return true
  }

  const Tag = markup && isCorrectMarkup(markup) ? markup : 'p'

  return (
    <Tag
      data-testid={testId}
      ref={ref}
      id={id}
      style={numberOfLines ? { WebkitLineClamp: numberOfLines } : {}}
      aria-label={accessibilityLabel}
      className={classes}
      {...others}
    >
      {children}
    </Tag>
  )
})

Text.displayName = ComponentName.Text
export default Text
