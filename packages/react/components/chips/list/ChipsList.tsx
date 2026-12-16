import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ChipsListProps, ChipsListRef } from '@/components/chips/list/ChipsListProps'

/**
 * ChipsList Component
 * Container that groups Chips.
 * @param children {ReactNode | ReactElement} Chips of the list
 * @param multiple {boolean} Multiple selection mode: Native shows a check icon on active chips, Web adds the `is-multiple` class
 * @param scrollable {boolean} Makes the list scrollable horizontally. Default: `true` on Native, not scrollable on Web
 * @param accessibilityLabelledBy {string} Id of the element that labels the list (`aria-labelledby` on Web, `accessibilityLabelledBy` on Android)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute. Native: applied as `nativeID` only when `scrollable` is `false`
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const ChipsList = forwardRef<ChipsListRef, ChipsListProps>(
  ({ className, id, children, multiple, scrollable, accessibilityLabelledBy, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx('chips-list', multiple && is('multiple'), scrollable && is('scrollable'), className),
    )

    return (
      <div ref={ref} id={id} role='group' aria-labelledby={accessibilityLabelledBy} className={classes} data-testid={testId} {...others}>
        {children}
      </div>
    )
  },
)

ChipsList.displayName = ComponentName.ChipsList
export default ChipsList
