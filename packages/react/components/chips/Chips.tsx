import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { ChipsProps, ChipsRef } from '@/components/chips/ChipsProps'

/**
 * Chips Component
 * Selectable chip that has to be rendered inside a ChipsList component.
 * @param children {string | ReactNode} Chips content
 * @param active {boolean} Renders the chips as selected (`aria-pressed` on Web). Native: also shows a check icon when the parent ChipsList is `multiple`
 * @param disabled {boolean} Disables the chips
 * @param onClick {(e?: OnClickEvent) => void} Called when the chips is pressed; `e` is the click event on Web and the press event on Native
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute (`nativeID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the chips
 */
const Chips = forwardRef<ChipsRef, ChipsProps>(
  ({ className, onClick, children, active, disabled, id, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('chips', active && is('active'), className))

    return (
      <button
        data-testid={testId}
        ref={ref}
        {...{ disabled: disabled }}
        aria-disabled={disabled}
        id={id}
        aria-pressed={!!active}
        className={classes}
        onClick={(e) => {
          onClick?.(e)
        }}
        {...others}
      >
        {children}
      </button>
    )
  },
)

Chips.displayName = ComponentName.Chips
export default Chips
