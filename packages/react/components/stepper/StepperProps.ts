import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Stepper Interface
 */
export interface StepperProps extends CommonProps, Dev {
  /** Step elements; the one marked `current` (the first by default) drives the displayed step count, label and icon */
  children?: ReactNode
}

export type StepperRef = HTMLDivElement
export type StepperNativeRef = View
