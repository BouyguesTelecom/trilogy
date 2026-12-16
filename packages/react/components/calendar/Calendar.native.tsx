import { TypographyAlign } from '@/objects/Typography/TypographyAlign'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import translation from '@trilogy-ds/locales/lib/calendar'
import { forwardRef, useCallback, useEffect, useMemo, useState } from 'react'
import { Modal, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { ComponentName } from '@/components/enumsComponentsName'
import { Icon } from '@/components/icon'
import { Text } from '@/components/text'
import { CalendarYearsOrder } from '@/components/calendar/CalendarEnum'
import { CalendarProps, ChangeEventCalendar } from '@/components/calendar/CalendarProps'
import { Theme } from '@/constants/theme'

const days = [
  translation.days[1],
  translation.days[2],
  translation.days[3],
  translation.days[4],
  translation.days[5],
  translation.days[6],
  translation.days[0],
]
const months = [...translation.months]
const currentDate = new Date()

const checkIsRange = (date: ChangeEventCalendar): date is [Date, Date] | [Date] | [] => {
  return !(date instanceof Date)
}

/**
 * Calendar Component
 * Month calendar to pick a single date or a date range.
 * @param value {ChangeEventCalendar} Selected date (`Date`) or range (`[Date, Date]`, `[Date]` or `[]`); a range value switches the calendar to range selection. Default: today.
 * @param minDate {Date} Minimum selectable date. Default: January 1st, 10 years before the current year.
 * @param maxDate {Date} Maximum selectable date. Default: December 31st, 10 years after the current year.
 * @param disabledDates {Date[]} Dates that cannot be selected.
 * @param disabled {boolean} Disables the whole calendar, including the month navigation.
 * @param readOnly {boolean} Prevents changing the selection; the calendar stays navigable.
 * @param yearsOrder {CalendarYearsOrder | CalendarYearsOrderValues} Order of the years in the year selector (asc|desc). Default: asc.
 * @param onChange {(value: ChangeEventCalendar) => void} Called with the new date or range when the selection changes.
 * @param onMonthChange {(month: Date) => void} Called with a date of the new visible month (same day of month as before) when the month or year changes.
 * @param testId {string} Test id: `data-testid` on the table on Web, `testID` on every day button on Native.
 */
const Calendar = forwardRef<View, CalendarProps>(
  (
    {
      value = currentDate,
      minDate = new Date(currentDate.getFullYear() - 10, 0, 1),
      maxDate = new Date(currentDate.getFullYear() + 10, 12, 0),
      disabled,
      readOnly,
      disabledDates,
      testId,
      onChange,
      onMonthChange,
      yearsOrder = CalendarYearsOrder.ASC,
    },
    ref,
  ) => {
    const [visibleMonth, setVisibleMonth] = useState<Date>(
      value instanceof Date ? value : value[0] || currentDate,
    )
    const [activeDate, setActiveDate] = useState<ChangeEventCalendar>(value)
    const [dateEndHovered, setDateEndHovered] = useState<Date>()
    const [showMonthPicker, setShowMonthPicker] = useState<boolean>(false)
    const [showYearPicker, setShowYearPicker] = useState<boolean>(false)

    const backgroundColor = getColorStyle(TrilogyColor.BACKGROUND)
    const shadowColor = getColorStyle(TrilogyColor.DISABLED)
    const disabledFadeColor = getColorStyle(TrilogyColor.DISABLED_FADE)
    const mainColor = getColorStyle(TrilogyColor.MAIN)
    const mainFadeColor = getColorStyle(TrilogyColor.MAIN_FADE)
    const disabledColor = getColorStyle(TrilogyColor.DISABLED)

    const styles = useMemo(
      () =>
        StyleSheet.create({
          calendar: {
            backgroundColor,
            borderRadius: Theme.radius.lg,
            padding: 24,
            shadowColor,
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 4,
            width: '85%',
            alignSelf: 'center',
          },
          header: {
            alignContent: 'center',
            marginBottom: 16,
          },
          headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
            paddingBottom: 16,
          },
          navButton: {
            width: 36,
            height: 36,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
            backgroundColor: 'transparent',
          },
          iconWrapper: {
            alignItems: 'center',
            justifyContent: 'center',
          },
          disabledButton: {
            opacity: 0.5,
          },
          monthYearContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          },
          dropdownContainer: {
            flexDirection: 'row',
            gap: 12,
            justifyContent: 'center',
          },
          monthSelector: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            backgroundColor,
            borderRadius: 4,
            borderWidth: 1,
            borderColor: disabledFadeColor,
            width: 80,
            alignItems: 'center',
            height: 30,
            justifyContent: 'center',
          },
          yearSelector: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            backgroundColor,
            borderRadius: 4,
            borderWidth: 1,
            borderColor: disabledFadeColor,
            width: 80,
            alignItems: 'center',
            height: 30,
            justifyContent: 'center',
          },
          selectorContent: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          },
          selectorText: {
            fontSize: 14,
            fontWeight: '500',
            color: '#495057',
            flex: 1,
            width: '100%',
          },
          dropdownIcon: {
            marginLeft: 4,
            width: 12,
            height: 12,
            alignItems: 'center',
            justifyContent: 'center',
          },
          daysLabelRow: {
            flexDirection: 'row',
            marginBottom: 8,
            justifyContent: 'space-between',
          },
          dayLabel: {
            flex: 1,
            alignItems: 'center',
            paddingVertical: Platform.OS === 'android' ? 6 : 4,
            height: Platform.OS === 'android' ? 42 : 36,
            justifyContent: 'center',
            maxWidth: Platform.OS === 'android' ? 42 : 36,
            minWidth: Platform.OS === 'android' ? 42 : 36,
          },
          dayLabelText: {
            fontSize: 12,
            fontWeight: '600',
            color: '#6c757d',
            textTransform: 'uppercase',
            width: '100%',
          },
          body: {
            gap: 8,
          },
          weekRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 0,
          },
          emptyDay: {
            flex: 1,
            height: Platform.OS === 'android' ? 42 : 36,
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: Platform.OS === 'android' ? 42 : 36,
            minWidth: Platform.OS === 'android' ? 42 : 36,
          },
          dayButton: {
            flex: 1,
            height: Platform.OS === 'android' ? 42 : 36,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: Theme.radius.sm,
            backgroundColor: 'transparent',
            maxWidth: Platform.OS === 'android' ? 42 : 36,
            minWidth: Platform.OS === 'android' ? 42 : 36,
          },
          dayText: {
            fontSize: 14,
            fontWeight: '400',
            color: '#212529',
            width: '100%',
          },
          activeDay: {
            backgroundColor: mainColor,
          },
          activeDayText: {
            color: backgroundColor,
            fontWeight: '600',
            width: '100%',
          },
          disabledDay: {
            backgroundColor: disabledFadeColor,
            opacity: 0.6,
          },
          disabledDayText: {
            color: disabledColor,
            width: '100%',
          },
          dateStart: {
            backgroundColor: mainColor,
            borderTopLeftRadius: Theme.radius.sm,
            borderBottomLeftRadius: Theme.radius.sm,
            borderTopRightRadius: Theme.radius.xs,
            borderBottomRightRadius: Theme.radius.xs,
          },
          dateEnd: {
            backgroundColor: mainColor,
            borderTopRightRadius: Theme.radius.sm,
            borderBottomRightRadius: Theme.radius.sm,
            borderTopLeftRadius: Theme.radius.xs,
            borderBottomLeftRadius: Theme.radius.xs,
          },
          dateInRange: {
            backgroundColor: mainFadeColor,
            borderRadius: 0,
          },
          roundedLeft: {
            borderTopLeftRadius: Theme.radius.sm,
            borderBottomLeftRadius: Theme.radius.sm,
          },
          roundedRight: {
            borderTopRightRadius: Theme.radius.sm,
            borderBottomRightRadius: Theme.radius.sm,
          },
          todayButton: {
            borderWidth: 0,
            backgroundColor: 'transparent',
          },
          todayText: {
            fontWeight: '600',
            color: mainColor,
          },
          modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          },
          pickerContainer: {
            backgroundColor,
            borderRadius: 8,
            maxHeight: 300,
            width: 200,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 8,
            elevation: 5,
          },
          pickerScrollView: {
            maxHeight: 300,
          },
          pickerItem: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: backgroundColor,
          },
          pickerItemSelected: {
            backgroundColor: mainColor,
          },
          pickerItemDisabled: {
            opacity: 0.5,
          },
          pickerItemText: {
            fontSize: 16,
            color: '#212529',
            flex: 1,
            lineHeight: 20,
          },
          pickerItemTextSelected: {
            color: '#ffffff',
            fontWeight: '600',
          },
          pickerItemTextDisabled: {
            color: '#6c757d',
          },
        }),
      [backgroundColor, shadowColor, disabledFadeColor, mainColor, mainFadeColor, disabledColor],
    )

    const isRange = checkIsRange(activeDate)

    const isNextDisabled = useMemo(
      () =>
        disabled ||
        (maxDate?.getMonth() === visibleMonth?.getMonth() && maxDate?.getFullYear() === visibleMonth?.getFullYear()),
      [maxDate, visibleMonth, disabled],
    )

    const isPrevDisabled = useMemo(
      () =>
        disabled ||
        (minDate?.getMonth() === visibleMonth?.getMonth() && minDate?.getFullYear() === visibleMonth?.getFullYear()),
      [minDate, visibleMonth, disabled],
    )

    const getAllDaysInMonth = useCallback((year: number, month: number) => {
      const date = new Date(year, month, 1)
      const days: Array<Date | null> = []
      const firstDayOfMonth = (date.getDay() + 6) % 7
      const lastDayOfMonth = new Date(year, month + 1, 0).getDate()
      const allDays: Array<(Date | null)[]> = []

      for (let i = 0; i < firstDayOfMonth; i++) days.push(null)

      for (let day = 1; day <= lastDayOfMonth; day++) days.push(new Date(year, month, day))

      while (days.length % 7 !== 0) {
        days.push(null)
      }

      for (let i = 0; i < days.length; i += 7) allDays.push(days.slice(i, i + 7))
      return allDays
    }, [])

    const yearsBetween = useMemo(() => {
      const minYear = minDate.getFullYear()
      const maxYear = maxDate.getFullYear()
      const currentYear = value instanceof Date && value?.getFullYear()
      const isCurrentYearInclude = currentYear && currentYear >= minYear && currentYear <= maxYear
      const isDesc = yearsOrder === CalendarYearsOrder.DESC
      let years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => {
        const year = isDesc ? maxYear - i : minYear + i
        return {
          value: year,
          disabled: false,
        }
      })
      if (currentYear && !isCurrentYearInclude) {
        const currentYearEntry = { value: currentYear, disabled: true }
        const shouldPrepend = isDesc ? currentYear > maxYear : currentYear < minYear
        years = shouldPrepend ? [currentYearEntry, ...years] : [...years, currentYearEntry]
      }
      return years
    }, [minDate, maxDate, value, yearsOrder])

    const availableMonths = useMemo(() => {
      const currentYear = visibleMonth.getFullYear()
      const minYear = minDate.getFullYear()
      const maxYear = maxDate.getFullYear()
      const minMonth = minDate.getMonth()
      const maxMonth = maxDate.getMonth()

      return Array.from({ length: 12 }, (_, monthIndex) => {
        if (currentYear < minYear || currentYear > maxYear) return false
        if (currentYear === minYear && monthIndex < minMonth) return false
        if (currentYear === maxYear && monthIndex > maxMonth) return false
        return true
      })
    }, [minDate, maxDate, visibleMonth])

    const availableYear = useMemo(() => {
      const minYear = minDate.getFullYear()
      const maxYear = maxDate.getFullYear()
      return Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i)
    }, [minDate, maxDate, visibleMonth])

    const allDaysInMonth = useMemo(() => {
      const activeYear = visibleMonth.getFullYear()
      const activeMonth = visibleMonth.getMonth()
      return getAllDaysInMonth(activeYear, activeMonth)
    }, [visibleMonth])

    const handleClickNextPrevMonth = useCallback(
      (month: number) => {
        const nextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + month, visibleMonth.getDate())
        setVisibleMonth(nextMonth)
        onMonthChange && onMonthChange(nextMonth)
      },
      [visibleMonth, onMonthChange],
    )

    const handleMonthSelect = useCallback(
      (selectedMonth: number) => {
        const newDate = new Date(visibleMonth.getFullYear(), selectedMonth, visibleMonth.getDate())
        setVisibleMonth(newDate)
        onMonthChange && onMonthChange(newDate)
      },
      [visibleMonth, onMonthChange, minDate, maxDate],
    )

    const handleYearSelect = useCallback(
      (selectedYear: number) => {
        const newDate = new Date(selectedYear, visibleMonth.getMonth(), visibleMonth.getDate())

        if (newDate.getTime() < minDate.getTime() || newDate.getTime() > maxDate.getTime()) {
          if (newDate.getTime() < minDate.getTime()) {
            setVisibleMonth(new Date(selectedYear, minDate.getMonth(), visibleMonth.getDate()))
            onMonthChange && onMonthChange(new Date(selectedYear, minDate.getMonth(), visibleMonth.getDate()))
          } else {
            setVisibleMonth(new Date(selectedYear, maxDate.getMonth(), visibleMonth.getDate()))
            onMonthChange && onMonthChange(new Date(selectedYear, maxDate.getMonth(), visibleMonth.getDate()))
          }
          return
        }

        setVisibleMonth(newDate)
        onMonthChange && onMonthChange(newDate)
      },
      [visibleMonth, onMonthChange, minDate, maxDate],
    )

    const handlePressDay = useCallback(
      (day: Date) => {
        if (readOnly) return

        const newDate = day
        let newActiveDate: ChangeEventCalendar = [newDate]
        if (!isRange) newActiveDate = newDate

        if (isRange && activeDate.length === 1 && newDate.getTime() > activeDate[0].getTime()) {
          newActiveDate = [...activeDate, newDate]
        }

        setActiveDate(newActiveDate)
        setDateEndHovered(undefined)
        onChange && onChange(newActiveDate)
      },
      [onChange, readOnly, activeDate, isRange],
    )

    useEffect(() => {
      setActiveDate(value)
      if (value instanceof Date) return setVisibleMonth(value)
      if (!(value instanceof Date) && value[0]) {
        if (value[1]) {
          return setVisibleMonth(value[1])
        }
        return setVisibleMonth(value[0])
      }
    }, [value])

    const renderDayButton = (day: Date | null, dayIndex: number) => {
      if (!day) {
        return <View key={dayIndex} style={styles.emptyDay} />
      }

      const isDateStart = isRange && activeDate[0] && day?.getTime() === activeDate[0].getTime()
      const isDateEnd = isRange && activeDate[1] && day?.getTime() === activeDate[1].getTime()
      const today = new Date()

      const isToday =
        day?.getFullYear() === today.getFullYear() &&
        day?.getMonth() === today.getMonth() &&
        day?.getDate() === today.getDate()

      const isActive = !isRange
        ? day?.getFullYear() === activeDate.getFullYear() &&
          day?.getMonth() === activeDate.getMonth() &&
          day?.getDate() === activeDate.getDate()
        : activeDate?.some(
            (date) =>
              date?.getFullYear() === day?.getFullYear() &&
              date?.getMonth() === day?.getMonth() &&
              date?.getDate() === day?.getDate(),
          )

      const isDisabled =
        disabled ||
        (day && day.getTime() > maxDate?.getTime()) ||
        (day && day.getTime() < minDate?.getTime()) ||
        (day &&
          disabledDates?.some(
            (date) =>
              date?.getFullYear() === day?.getFullYear() &&
              date?.getMonth() === day?.getMonth() &&
              date?.getDate() === day?.getDate(),
          )) ||
        false

      const isInRange =
        (isRange &&
          activeDate[0] &&
          dateEndHovered &&
          day &&
          day.getTime() >= activeDate[0].getTime() &&
          day.getTime() < dateEndHovered.getTime()) ||
        (isRange &&
          activeDate[0] &&
          activeDate[1] &&
          day &&
          day.getTime() >= activeDate[0].getTime() &&
          day.getTime() < activeDate[1].getTime())

      return (
        <TouchableOpacity
          testID={testId}
          key={dayIndex}
          disabled={isDisabled}
          onPress={() => !isDisabled && handlePressDay(day)}
          onPressIn={() => {
            if (!isRange) return
            if (activeDate[0] !== undefined && activeDate.length === 1) {
              setDateEndHovered(day)
            }
          }}
          onPressOut={() => {
            if (isRange && activeDate.length === 1) {
              setDateEndHovered(undefined)
            }
          }}
          accessible={true}
          accessibilityRole='button'
          accessibilityState={{
            selected: isActive,
            disabled: isDisabled,
          }}
          style={[
            styles.dayButton,
            isToday && styles.todayButton,
            isActive && styles.activeDay,
            isDisabled && styles.disabledDay,
            isInRange && styles.dateInRange,
            isDateStart && styles.dateStart,
            isDateEnd && styles.dateEnd,
            dayIndex === 0 && styles.roundedLeft,
            dayIndex === 6 && styles.roundedRight,
          ]}
        >
          <Text
            typo={TypographyAlign.TEXT_CENTERED}
            style={[
              styles.dayText,
              isToday && styles.todayText,
              isActive && styles.activeDayText,
              isDisabled && styles.disabledDayText,
            ]}
          >
            {day.getDate()}
          </Text>
        </TouchableOpacity>
      )
    }

    return (
      <View ref={ref} style={styles.calendar}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              onPress={() => handleClickNextPrevMonth(-1)}
              disabled={isPrevDisabled}
              accessible={true}
              accessibilityRole='button'
              accessibilityState={{ disabled: isPrevDisabled }}
              style={[styles.navButton, isPrevDisabled && styles.disabledButton]}
            >
              <View style={styles.iconWrapper}>
                <Icon name='tri-arrow-left' />
              </View>
            </TouchableOpacity>

            <View style={styles.monthYearContainer}>
              <View style={styles.dropdownContainer}>
                <TouchableOpacity
                  style={styles.monthSelector}
                  accessible={true}
                  accessibilityRole='button'
                  onPress={() => setShowMonthPicker(true)}
                >
                  <View style={styles.selectorContent}>
                    <Text typo={TypographyAlign.TEXT_CENTERED} style={styles.selectorText}>
                      {months[visibleMonth.getMonth()]}
                    </Text>
                    <View style={styles.dropdownIcon}>
                      <Icon name='tri-arrow-down' />
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.yearSelector}
                  accessible={true}
                  accessibilityRole='button'
                  onPress={() => setShowYearPicker(true)}
                >
                  <View style={styles.selectorContent}>
                    <Text typo={TypographyAlign.TEXT_CENTERED} style={styles.selectorText}>
                      {visibleMonth.getFullYear()}
                    </Text>
                    <View style={styles.dropdownIcon}>
                      <Icon name='tri-arrow-down' />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => handleClickNextPrevMonth(1)}
              disabled={isNextDisabled}
              accessible={true}
              accessibilityRole='button'
              accessibilityState={{ disabled: isNextDisabled }}
              style={[styles.navButton, isNextDisabled && styles.disabledButton]}
            >
              <View style={styles.iconWrapper}>
                <Icon name='tri-arrow-right' />
              </View>
            </TouchableOpacity>
          </View>

          {/* Days labels */}
          <View style={styles.daysLabelRow}>
            {days.map((day, index) => (
              <View key={index} style={styles.dayLabel}>
                <Text typo={TypographyAlign.TEXT_CENTERED} style={styles.dayLabelText}>
                  {day.slice(0, 1)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Calendar body */}
        <View style={styles.body}>
          {allDaysInMonth.map((week, weekIndex) => (
            <View key={weekIndex} style={styles.weekRow}>
              {week.map((day, dayIndex) => renderDayButton(day, dayIndex))}
            </View>
          ))}
        </View>

        {/* Month Picker Modal */}
        <Modal
          visible={showMonthPicker}
          transparent={true}
          animationType='fade'
          onRequestClose={() => setShowMonthPicker(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={StyleSheet.absoluteFillObject}
              activeOpacity={1}
              onPress={() => setShowMonthPicker(false)}
            />
            <View style={styles.pickerContainer}>
              <ScrollView style={styles.pickerScrollView}>
                {months.map((monthName, monthIndex) => (
                  <TouchableOpacity
                    key={monthIndex}
                    style={[
                      styles.pickerItem,
                      visibleMonth.getMonth() === monthIndex && styles.pickerItemSelected,
                      !availableMonths[monthIndex] && styles.pickerItemDisabled,
                    ]}
                    disabled={!availableMonths[monthIndex]}
                    onPress={() => {
                      if (availableMonths[monthIndex]) {
                        handleMonthSelect(monthIndex)
                        setShowMonthPicker(false)
                      }
                    }}
                  >
                    <Text
                      typo={TypographyAlign.TEXT_LEFT}
                      style={[
                        styles.pickerItemText,
                        visibleMonth.getMonth() === monthIndex && styles.pickerItemTextSelected,
                        !availableMonths[monthIndex] && styles.pickerItemTextDisabled,
                      ]}
                    >
                      {monthName}
                    </Text>
                    {visibleMonth.getMonth() === monthIndex && <Icon name='tri-check' />}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Year Picker Modal */}
        <Modal
          visible={showYearPicker}
          transparent={true}
          animationType='fade'
          onRequestClose={() => setShowYearPicker(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={StyleSheet.absoluteFillObject}
              activeOpacity={1}
              onPress={() => setShowYearPicker(false)}
            />
            <View style={styles.pickerContainer}>
              <ScrollView style={styles.pickerScrollView}>
                {yearsBetween.map((year) => (
                  <TouchableOpacity
                    key={year.value}
                    style={[
                      styles.pickerItem,
                      visibleMonth.getFullYear() === year.value && styles.pickerItemSelected,
                      !availableYear.includes(year.value) && styles.pickerItemDisabled,
                    ]}
                    disabled={!availableYear.includes(year.value)}
                    onPress={() => {
                      if (availableYear.includes(year.value)) {
                        handleYearSelect(year.value)
                        setShowYearPicker(false)
                      }
                    }}
                  >
                    <Text
                      typo={TypographyAlign.TEXT_LEFT}
                      style={[
                        styles.pickerItemText,
                        visibleMonth.getFullYear() === year.value && styles.pickerItemTextSelected,
                        !availableYear.includes(year.value) && styles.pickerItemTextDisabled,
                      ]}
                    >
                      {String(year.value)}
                    </Text>
                    {visibleMonth.getFullYear() === year.value && <Icon name='tri-check' />}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    )
  },
)

Calendar.displayName = ComponentName.Calendar
export default Calendar
