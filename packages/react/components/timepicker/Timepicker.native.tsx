import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import TimepickerCircular from '@/components/timepicker/circular/TimepickerCircular.native'
import TimepickerDefault from '@/components/timepicker/default/TimepickerDefault.native'
import { TimepickerNativeRef, TimepickerProps } from '@/components/timepicker/TimepickerProps'

/**
 * Timepicker Component
 * Time input in "HH:MM" format, either a field with scroll selectors or a circular clock.
 * @param circular {boolean} Uses the circular clock instead of the field with scroll selectors. Default: false.
 * @param label {string} Label text (field picker only)
 * @param sample {string} Example text shown below the label (field picker only)
 * @param help {string} Help text shown below the field (field picker only)
 * @param required {boolean} Marks the field as required (field picker only)
 * @param value {string} Current time in "HH:MM" format, for example "14:30". Default: "00:00".
 * @param disabled {boolean} Disables the picker. Default: false.
 * @param step {number} Minute increment. Default: 1 for the field picker, 5 for the circular clock.
 * @param onChange {(time: string) => void} Called with the new "HH:MM" time when it changes; it receives no event.
 * @param id {string} Custom id attribute (field picker: the input; circular clock: the root element)
 * @param testId {string} Test id for test integration
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes (field picker: the field wrapper; circular clock: the root element)
 */
const Timepicker = forwardRef<TimepickerNativeRef, TimepickerProps>(
  ({ circular, ...props }, ref): JSX.Element => {
    if (circular) return <TimepickerCircular ref={ref} {...props} />
    return <TimepickerDefault ref={ref} {...props} />
  },
)

Timepicker.displayName = ComponentName.Timepicker
export default Timepicker
