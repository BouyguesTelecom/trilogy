import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { type TextInput, type View } from 'react-native'

interface BaseTimepickerProps extends CommonProps, Dev {
  /** Current time in "HH:MM" format, for example "14:30". Default: "00:00". */
  value?: string
  /** Called with the new "HH:MM" time when it changes; it receives no event */
  onChange?: (time: string) => void
  /** Disables the picker. Default: false. */
  disabled?: boolean
  /** Minute increment. Default: 1 for the field picker, 5 for the circular clock. */
  step?: number
}

interface DefaultTimepickerProps extends BaseTimepickerProps {
  /** Uses the circular clock instead of the field with scroll selectors. Default: false. */
  circular?: false
  /** Label text (field picker only) */
  label?: string
  /** Example text shown below the label (field picker only) */
  sample?: string
  /** Marks the field as required (field picker only) */
  required?: boolean
  /** Help text shown below the field (field picker only) */
  help?: string
}

interface CircularTimepickerProps extends BaseTimepickerProps {
  /** Uses the circular clock instead of the field with scroll selectors */
  circular: true
}

export type TimepickerProps = DefaultTimepickerProps | CircularTimepickerProps
export type TimepickerRef = HTMLDivElement | HTMLInputElement
export type TimepickerNativeRef = View | TextInput
