import { IconName, IconNameValues } from '@/components/icon'
import { StickerProps } from '@/components/sticker/StickerProps'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { TouchableOpacity } from 'react-native'
import { ElementType } from 'react'

/**
 * Tabs Item Interface
 */
export type TabSticker = Pick<StickerProps, 'label' | 'iconName' | 'variant'>

export interface TabProps extends Clickable, Accessibility, Dev, CommonProps {
  /** Activates this tab when true */
  active?: boolean
  /** Link target: Web renders `routerLink`, Native opens the URL; the tab is not activated */
  to?: string
  /** Link target: Web renders `routerLink`, Native opens the URL; the tab is not activated */
  href?: string
  /** Element used to render the tab when `to` or `href` is set (Web only) */
  routerLink?: ElementType
  /** Name of the icon displayed in the tab */
  iconName?: IconNameValues | IconName
  /** Text of the tab */
  label?: string
  /** Sticker displayed above the tab: a label, or `{ label, iconName, variant }` */
  sticker?: string | TabSticker
  /** Disables the tab: click and press are ignored */
  disabled?: boolean
  /** Id of the panel controlled by the tab, set as `aria-controls` (Web only) */
  ariaControls?: string
}

export type TabRef = HTMLElement | HTMLButtonElement | HTMLLinkElement
export type TabNativeRef = TouchableOpacity
