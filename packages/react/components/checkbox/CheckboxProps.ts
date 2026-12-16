import { ReactNode } from 'react'
import { TouchableOpacity } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'

export type CheckboxChangeEventHandler = (event: {
  checkboxValue: string
  checkboxName: string
  checkboxChecked: boolean
  checkboxId: string
}) => void

/**
 * Checkbox Interface
 */
export type CheckboxProps = Pick<CheckboxPropsPossibilities, keyof CheckboxPropsPossibilities>
type CheckboxPropsPossibilities = CheckboxWithLabel | CheckboxWithChildren

interface CheckboxCommonProps extends Accessibility, CommonProps, Dev {
  /** Checked state */
  checked?: boolean
  /** Disables the checkbox */
  disabled?: boolean
  /** Prevents the user from changing the checked state */
  readonly?: boolean
  /** Called with `{ checkboxValue, checkboxName, checkboxChecked, checkboxId }` when the checked state changes */
  onChange?: CheckboxChangeEventHandler
  /** Name of the checkbox, sent as `checkboxName` to onChange */
  name?: string
  /** Value of the checkbox input, sent as `checkboxValue` to onChange (Web) */
  value?: string
  /** Marks the input as required (Web) */
  required?: boolean
}

interface CheckboxWithLabel extends CheckboxCommonProps {
  /** Label of the checkbox */
  label: string
  /** Not allowed together with `label` */
  children?: never
}

interface CheckboxWithChildren extends CheckboxCommonProps {
  /** Label content (Web), not allowed together with `label` */
  children: ReactNode
  /** Not allowed together with `children` */
  label?: never
}

export type CheckboxRef = HTMLDivElement
export type CheckboxNativeRef = TouchableOpacity
