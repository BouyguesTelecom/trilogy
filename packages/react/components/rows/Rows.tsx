import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { RowsProps, RowsRef } from '@/components/rows/RowsProps'

/**
 * Rows Component
 * Vertical container stacking Row elements with a configurable gap.
 * @param children {ReactNode} Rows content
 * @param gap {GapSize} Gap size between rows (0 to 10). Native default: 16px; Web default: the stylesheet gap
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Rows = forwardRef<RowsRef, RowsProps>(({ className, id, gap, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()

  return (
    <div
      data-testid={testId}
      ref={ref}
      id={id}
      className={hashClass(
        styled,
        clsx('rows', gap && has(`gap-${gap}`), typeof gap !== 'undefined' && gap === 0 && is('gapless'), className),
      )}
      {...others}
    />
  )
})

Rows.displayName = ComponentName.Rows
export default Rows
