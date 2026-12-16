import clsx from 'clsx'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import { AutoCompleteMenuProps } from '@/components/autocomplete/menu/AutoCompleteMenuProps'

/**
 * AutoCompleteMenu Component
 * List of suggestions displayed under an AutoComplete input.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Menu items (AutoCompleteItem components)
 * @param absolute {boolean} Absolute position of the menu
 * @param fullwidth {boolean} Full width of the menu
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param suggestions {string[]} Suggestions displayed in the list
 * @param handleSelectItem {(text: string) => void} Called with the suggestion when it is pressed
 */
const AutoCompleteMenu = ({ children, className, id, absolute, fullwidth, testId }: AutoCompleteMenuProps): JSX.Element => {
  const { styled } = useTrilogyContext()

  return (
    <div
      id={id}
      role='list'
      data-testid={testId}
      className={hashClass(
        styled,
        clsx('autocomplete-menu', absolute && is('absolute'), fullwidth && is('fullwidth'), className),
      )}
    >
      {children}
    </div>
  )
}

export default AutoCompleteMenu
