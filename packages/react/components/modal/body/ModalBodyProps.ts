import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Modal Body Interface
 */
export interface ModalBodyProps extends CommonProps, Dev {
  /** Body content */
  children: ReactNode
}

export type ModalBodyRef = HTMLDivElement
export type ModalBodyNativeRef = View
