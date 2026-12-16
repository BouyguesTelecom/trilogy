import { ButtonVariant } from '@/components/button'
import { IconName, IconNameValues } from '@/components/icon'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'
import { ReactNode } from 'react'

export interface PromptButtonProps extends Accessibility, Dev, CommonProps, Clickable {
  /** Button content */
  children?: ReactNode
  /** Icon displayed before the content */
  iconName?: IconName | IconNameValues
  /** Disables the button, also disabled when the prompt is disabled */
  disabled?: boolean
  /** Prevents `onClick` from being called, also read-only when the prompt is read-only */
  readOnly?: boolean
  /** Highlights the button with the main color */
  active?: boolean
  /** Makes the button round (Web: `is-rounded` class; Native: 36 radius) */
  rounded?: boolean
  /** Visual variant (CONVERSION|PRIMARY|SECONDARY|GHOST). Default: GHOST */
  variant?: ButtonVariant
}

export type PromptButtonRef = HTMLAnchorElement | HTMLElement | HTMLInputElement | HTMLButtonElement
export type PromptButtonNativeRef = View
