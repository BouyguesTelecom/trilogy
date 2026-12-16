import { Dev } from "@/objects/facets/Dev"
import { CalendarYearsOrder, CalendarYearsOrderValues } from '@/components/calendar/CalendarEnum'

export type ChangeEventCalendar = Date | [Date, Date] | [Date] | []

export interface CalendarProps extends Dev {
  /** Selected date, or selected range (`[Date, Date]`, `[Date]` or `[]`) */
  value?: ChangeEventCalendar
  /** Minimum selectable date */
  minDate?: Date
  /** Maximum selectable date */
  maxDate?: Date
  /** Disables the whole calendar, including the month navigation */
  disabled?: boolean
  /** Prevents changing the selection; the calendar stays navigable */
  readOnly?: boolean
  /** Called with the new date or range when the selection changes */
  onChange?: (e: ChangeEventCalendar) => void
  /** Called with a date of the new visible month (same day of month as before) when the month or year changes */
  onMonthChange?: (e: Date) => void
  /** Dates that cannot be selected */
  disabledDates?: Date[]
  /** Order of the years in the year selector: `asc` or `desc` */
  yearsOrder?: CalendarYearsOrder | CalendarYearsOrderValues
}
