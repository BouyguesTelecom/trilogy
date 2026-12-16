import { CalendarYearsOrder, CalendarYearsOrderValues } from '@/components/calendar/CalendarEnum'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { DatePickerStatus, DatePickerStatusValues } from '@/components/datepicker/DatePickerEnum'
import { Dispatch, InputEvent, SetStateAction } from 'react'

export type SegmentType = 'day' | 'month' | 'year'

export interface HandleKeyPress {
  event: InputEvent<HTMLSpanElement>
  type: 'day' | 'month' | 'year'
}

export interface DatePickerProps extends Dev, CommonProps {
  /** Selected date (format: YYYY-MM-DD); a falsy value empties the field */
  value?: string | null
  /** Called with the date (YYYY-MM-DD) when it changes: `(date: string | null) => void`; Native also calls it with `null` when the emptied field loses focus; there is no event */
  onChange?: (date: string | null) => void
  /** Minimum selectable date (format: YYYY-MM-DD); Native also rejects typed dates before it */
  minDate?: string
  /** Maximum selectable date (format: YYYY-MM-DD); Native also rejects typed dates after it */
  maxDate?: string
  /** Label of the field */
  label?: string
  /** Example text shown below the label */
  sample?: string
  /** Shows a required asterisk next to the label */
  required?: boolean
  /** Field status (success|warning|error|default) */
  status?: DatePickerStatus | DatePickerStatusValues
  /** Help text shown below the field */
  help?: string
  /** Disables the DatePicker */
  disabled?: boolean
  /** Dates that cannot be selected in the calendar */
  disabledDates?: Date[]
  /** Name attribute of the hidden input (Web only) */
  name?: string
  /** Order of the years in the calendar year selector (asc|desc). Default: asc */
  yearsOrder?: CalendarYearsOrder | CalendarYearsOrderValues
}

export interface Segment {
  sensitiveValue: number | false
  maxValue: number
  segment: string
  segmentPosition: number
  segmentSetter: Dispatch<SetStateAction<string>>
  label: string
  initValue: string
}

export interface Segments {
  day: Segment
  month: Segment
  year: Segment
}
