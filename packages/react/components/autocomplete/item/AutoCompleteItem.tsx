import clsx from 'clsx'
import { useState } from 'react'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import { Item } from '@/components/autocomplete/AutoCompleteProps'
import { AutoCompleteItemProps } from '@/components/autocomplete/item/AutoCompleteItemProps'

/**
 * AutoCompleteItem Component
 * Single suggestion of an AutoCompleteMenu.
 * @param item {string | Item} Item value, a string or a `{ label, data }` item
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param className {string} No effect: not read by the component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {string | ReactNode} Content of the item
 * @param active {boolean} Highlights the item as the active suggestion
 * @param suggestionSelected {(value: T) => void} Called with `item` when the item is clicked
 * @param id {string} Custom id attribute
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param onSelect {() => void} Called without arguments when the item is pressed
 */
const AutoCompleteItem = <T extends string | Item<unknown>>({
  children,
  suggestionSelected,
  testId,
  item,
  active,
  id,
}: AutoCompleteItemProps<T>): JSX.Element => {
  const { styled } = useTrilogyContext()
  const [isActive, setIsActive] = useState(false)

  return (
    <div
      id={id}
      onMouseOver={() => setIsActive(true)}
      onMouseOut={() => setIsActive(false)}
      role='listitem'
      data-testid={testId}
      className={hashClass(styled, clsx('autocomplete-item', active && is('active'), isActive && is('active')))}
      onClick={() => (suggestionSelected ? suggestionSelected(item) : '')}
    >
      {children}
    </div>
  )
}

export default AutoCompleteItem
