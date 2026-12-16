import { View } from 'react-native'
import { IconName, IconNameValues } from '@/components/icon'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'

/**
 * Stepper Step Interface
 */
export interface StepProps extends CommonProps, Dev {
  /** Marks the step as active */
  active?: boolean
  /** Marks the step as the current one, displayed in the Stepper header */
  current?: boolean
  /** Marks the step as done */
  done?: boolean
  /** Label of the step, displayed by the parent Stepper when the step is current */
  label?: string
  /** Icon displayed by the parent Stepper when the step is current */
  iconName?: IconName | IconNameValues
  /** Marks the step as in error */
  error?: boolean
}

export type StepRef = HTMLDivElement
export type StepNativeRef = View
