import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import TimepickerSelectorItem from '@/components/timepicker/default/selector/item/TimepickerSelectorItem'

interface SelectItem {
  label: string
  value: string | number
}

interface SelectProps {
  items: SelectItem[]
  value: string | number
  onValueChange: (value: string | number) => void
  visibleItems?: number
}

/**
 * TimepickerSelector Component
 * Scrollable list of selectable items that centers on the selected one.
 * @param items {SelectItem[]} Items to display, each with a label and a value
 * @param value {string | number} Value of the selected item
 * @param onValueChange {(value: string | number) => void} Called with the value of the picked item; it receives no event.
 * @param visibleItems {number} Number of items visible at once. Default: 5.
 */
export const TimepickerSelector = ({ items, value, onValueChange, visibleItems = 5 }: SelectProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { styled } = useTrilogyContext()

  useEffect(() => {
    const selectedIndex = items.findIndex((item) => item.value === value)
    if (selectedIndex !== -1 && containerRef.current) {
      const itemHeight = 36
      const scrollTop = selectedIndex * itemHeight - ((visibleItems - 1) * itemHeight) / 2
      containerRef.current.scrollTop = Math.max(0, scrollTop)
    }
  }, [value, items, visibleItems])

  return (
    <div
      ref={containerRef}
      className={hashClass(styled, clsx('timepicker-selector'))}
      style={{
        height: `${visibleItems * 48}px`,
      }}
    >
      {items.map((item, index) => (
        <TimepickerSelectorItem
          key={`${item.value}-${index}`}
          item={item}
          isSelected={item.value === value}
          onClick={() => onValueChange(item.value)}
        />
      ))}
    </div>
  )
}
