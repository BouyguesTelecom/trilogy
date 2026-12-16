import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { Invertable } from '@/objects/facets/Invertable'
import { Marginless } from '@/objects/facets/Marginless'
import { TypographyAlign, TypographyAlignValues } from '@/objects/Typography/TypographyAlign'
import { TypographyBold, TypographyBoldValues } from '@/objects/Typography/TypographyBold'
import { TypographyColor, TypographyColorValues } from '@/objects/Typography/TypographyColor'
import { TypographyTransform, TypographyTransformValues } from '@/objects/Typography/TypographyTransform'
import { TitleLevels, TitleLevelValues, TitleMarkup, TitleMarkupValues } from '@/components/title/TitleEnum'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Text } from 'react-native'
import { ReactNode } from 'react'

type Styles = { [key: string]: unknown }

/**
 * Title Interface
 */
export interface TitleProps extends Invertable, Accessibility, Clickable, Marginless, Dev, CommonProps {
  /** Title content */
  children?: ReactNode
  /** Title size (ONE|TWO|THREE|FOUR|FIVE|SIX, 1 to 6). Default: Web ONE; Native none (16px, semibold). */
  level?: TitleLevelValues | TitleLevels
  /** Typography variant(s); Native applies only color and alignment */
  typo?:
    | TypographyColor
    | TypographyColorValues
    | TypographyTransform
    | TypographyTransformValues
    | TypographyBold
    | TypographyBoldValues
    | TypographyAlign
    | TypographyAlignValues
    | Array<string>
    | string
  /** Displays the title as a loading skeleton */
  skeleton?: boolean
  /** HTML tag (H1|H2|H3|H4|H5|H6|P|SPAN|DIV). Default: p. */
  markup?: TitleMarkup | TitleMarkupValues
  /** Additional inline styles */
  style?: Styles
  /** Renders the title as a subtitle (Native: colored, only when no level is set) */
  subtitle?: boolean
  /** Renders the title as an overline (Native: colored and uppercase, only when no level is set) */
  overline?: boolean
}

export type TitleRef = HTMLParagraphElement | HTMLHeadingElement | HTMLDivElement
export type TitleNativeRef = Text
