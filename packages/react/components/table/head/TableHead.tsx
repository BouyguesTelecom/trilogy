import { forwardRef } from 'react'
import clsx from 'clsx'
import { TableHeadProps, TableHeadRef } from '@/components/table/head/TableHeadProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { has, is } from '@/services/classify'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { getColorClassName } from '@/objects/facets/Color'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * TableHead Component
 * Group of header rows forming the head of a table.
 * @param children {ReactNode} Rows of the head. Native: a string child is wrapped in a `Text`.
 * @param id {string} Id of the element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param color {TrilogyColor | TrilogyColorValues} Text color of the head.
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the head.
 * @param testId {string} Test id set as `data-testid` on the `thead`.
 * @param className {string} Additional CSS classes on the `thead`.
 */
const TableHead = forwardRef<TableHeadRef, TableHeadProps>(({ className, id, color, backgroundColor, testId, ...others }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  const classes = hashClass(
    styled,
    clsx(
      className,
      backgroundColor && has(getBackgroundClassName(backgroundColor)),
      color && is(getColorClassName(color)),
    ),
  )
  return <thead ref={ref} id={id} className={classes} data-testid={testId} {...others} />
})

TableHead.displayName = ComponentName.TableHead
export default TableHead
