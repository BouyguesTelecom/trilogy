import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { TitleLevels, TitleLevelValues, TitleMarkup, TitleMarkupValues } from '@/components/title/TitleEnum'
import { TitleProps, TitleRef } from '@/components/title/TitleProps'

const getTitleLevel = (level: TitleLevelValues | TitleLevels) => {
  if (level) {
    switch (level) {
      case TitleLevels.ONE:
        return is(`level-1`)
      case TitleLevels.TWO:
        return is(`level-2`)
      case TitleLevels.THREE:
        return is(`level-3`)
      case TitleLevels.FOUR:
        return is(`level-4`)
      case TitleLevels.FIVE:
        return is(`level-5`)
      case TitleLevels.SIX:
        return is(`level-6`)
      default:
        return is(`level-${level}`)
    }
  }
}

/**
 * If no markup return div with default level 1
 * key in Enum works only in TS or with number enum for JS
 * for string enum (as in this case) we need to use Object.values.includes for JS usage
 * string enum aren't reverse mapped so the first solution doesn't work
 */
const isCorrectMarkup = (stringMarkup: TitleMarkup | TitleMarkupValues) => {
  return stringMarkup in TitleMarkup || Object.values(TitleMarkup).includes(stringMarkup as TitleMarkup)
}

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
const Title = forwardRef<TitleRef, TitleProps>(
  (
    {
      level = TitleLevels.ONE,
      markup,
      children,
      className,
      id,
      typo,
      skeleton,
      inverted,
      onClick,
      accessibilityLabel,
      subtitle,
      overline,
      marginless,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'title',
        level && getTitleLevel(level),
        typo,
        skeleton && is('loading'),
        inverted && is('inverted'),
        marginless && is('marginless'),
        className,
      ),
    )

    const subtitleClasses = hashClass(styled, clsx('subtitle', typo, className))
    const overlineClasses = hashClass(styled, clsx('overline', typo, className))

    const Tag = markup && isCorrectMarkup(markup) ? markup : 'p'

    const getClassname = () => {
      if (subtitle) return subtitleClasses
      if (overline) return overlineClasses
      return classes
    }

    return (
      <Tag
        ref={ref}
        id={id}
        aria-label={accessibilityLabel}
        onClick={onClick}
        className={getClassname()}
        data-testid={testId}
        {...others}
      >
        {children}
      </Tag>
    )
  },
)

Title.displayName = ComponentName.Title
export default Title
