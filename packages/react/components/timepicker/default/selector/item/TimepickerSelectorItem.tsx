import { Text } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'

interface SelectItem {
  label: string
  value: string | number
}

interface WheelItemProps {
  item: SelectItem
  isSelected: boolean
  onClick: () => void
}

/**
 * TimepickerSelectorItem Component
 * Single item of a timepicker selector.
 * @param item {SelectItem} Item to display, with a label and a value
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param isSelected {boolean} Marks the item as selected
 * @param onClick {() => void} Called when the item is clicked; it receives no event.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param index {number} Position of the item in the list, used to compute its distance to the scroll offset
 * @param scrollOffset {number} Current vertical scroll offset, used to scale and fade the item
 */
const TimepickerSelectorItem = ({ item, isSelected, onClick }: WheelItemProps) => {
  const { styled } = useTrilogyContext()

  return (
    <div onClick={onClick} className={hashClass(styled, clsx('timepicker-selector-item', isSelected && is('active')))}>
      <Text>{item.label}</Text>
    </div>
  )
}

export default TimepickerSelectorItem
