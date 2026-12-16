import { TouchableOpacity } from 'react-native'
import { IconName, IconNameValues } from '@/components/icon'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { Fullwidth } from '@/objects/facets/Fullwidth'
import {
  ButtonMarkup,
  ButtonMarkupValues,
  ButtonType,
  ButtonTypeValues,
  ButtonVariant,
  ButtonVariantValues,
} from '@/components/button/ButtonEnum'
import { ElementType, ReactNode } from 'react'

/**
 * Button Interface
 */
export interface ButtonProps extends Accessibility, Fullwidth, Clickable, Dev, CommonProps {
  /** Button content (Web: also the `value` of the `input` markup; Native: only strings are rendered, unless `iconName` is set) */
  children?: ReactNode
  /** Disables the button (Web: also `aria-disabled` on a link, and `routerLink` is not used) */
  disabled?: boolean
  /** HTML element (button|input|a). Default: button */
  markup?: ButtonMarkup | ButtonMarkupValues
  /** Url of the link. Renders an `<a>` element */
  href?: string
  /** Router link destination, used with `routerLink`. Renders a link instead of a button */
  to?: string
  /** Loading state (Web: `is-loading` class; Native: shows a spinner in place of the content and disables the button) */
  loading?: boolean
  /** Name attribute of the button or input */
  name?: string
  /** Custom router link component, used with `to` */
  routerLink?: ElementType
  /** Button type (button|reset|submit). Default: button, or submit with the `input` markup */
  type?: ButtonType | ButtonTypeValues
  /** Icon displayed before the content (Web: not rendered with the `input` markup; Native: hidden while `loading`) */
  iconName?: IconName | IconNameValues
  /** Visual variant (CONVERSION|PRIMARY|SECONDARY|GHOST) */
  variant?: ButtonVariant | ButtonVariantValues
}

export type ButtonRef = HTMLAnchorElement | HTMLElement | HTMLInputElement | HTMLButtonElement
export type ButtonNativeRef = TouchableOpacity
