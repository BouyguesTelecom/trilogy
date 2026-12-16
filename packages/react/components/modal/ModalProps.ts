import { ReactNode } from 'react'
import { ModalSize } from '@/components/modal/ModalEnum'
import { ClickEvent } from '@/events/OnClickEvent'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'

/**
 * Modal Interface
 */
export interface ModalProps extends Accessibility, Dev, CommonProps {
  /** Modal content */
  children?: ReactNode
  /** Opens or closes the modal */
  active?: boolean
  /** Element rendered before the modal, it does not open the modal by itself */
  trigger?: ReactNode
  /** Hides the close button */
  hideCloseButton?: boolean
  /** Called when the user closes the modal, `e` is undefined on Escape (Web) and an empty object on Native */
  onClose?: ClickEvent
  /** Declared but not read by Modal: never called */
  onOpen?: ClickEvent
  /** Displays the modal as a side panel (Web only) */
  panel?: boolean
  /** Called once the modal is fully hidden, after the closing animation (Native only) */
  onModalHide?: () => void
  /** Prevents the user from closing the modal */
  unClosable?: boolean
  /** Modal size (SMALL|MEDIUM|LARGE), Web only */
  size?: ModalSize
  /** Modal title */
  title?: string
}

export type ModalRef = HTMLDivElement
export type ModalNativeRef = View
