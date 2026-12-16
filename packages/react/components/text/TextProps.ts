import { TypographyAlign, TypographyAlignValues } from '@/objects/Typography/TypographyAlign'
import { TypographyBold, TypographyBoldValues } from '@/objects/Typography/TypographyBold'
import { TypographyColor, TypographyColorValues } from '@/objects/Typography/TypographyColor'
import { TypographyTransform, TypographyTransformValues } from '@/objects/Typography/TypographyTransform'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { Invertable } from '@/objects/facets/Invertable'
import { TextLevels, TextLevelValues, TextMarkup, TextMarkupValues } from '@/components/text/TextEnum'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Text } from 'react-native'
import { ReactNode } from 'react'

type Styles = { [key: string]: any }

type Typo =
  | TypographyColor
  | TypographyColorValues
  | TypographyTransform
  | TypographyTransformValues
  | TypographyBold
  | TypographyBoldValues
  | TypographyAlign
  | TypographyAlignValues

/**
 * Text Interface
 */
export interface TextProps extends Invertable, Accessibility, Dev, CommonProps {
  /** Size level (1|2|3|4) */
  level?: TextLevels | TextLevelValues
  /** Content of the text */
  children?: ReactNode
  /** Typography value(s) for color, weight, alignment and transform */
  typo?: Typo | Array<string>
  /** HTML element used to render the text (P|SPAN) (Web only) */
  markup?: TextMarkup | TextMarkupValues
  /** Inline style */
  style?: Styles
  /** Displays the text as a loading skeleton */
  skeleton?: boolean
  /** Removes the margin after the text (Web only) */
  marginless?: boolean
  /** Maximum number of lines before the text is truncated with an ellipsis */
  numberOfLines?: number
}

export type TextRef = HTMLParagraphElement
export type TextNativeRef = Text

