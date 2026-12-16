import { forwardRef } from 'react'
import clsx from 'clsx'
import { TableBodyProps, TableBodyRef } from '@/components/table/body/TableBodyProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { has, is } from '@/services/classify'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { getColorClassName } from '@/objects/facets/Color'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * TableBody Component
 * Group of rows forming the body of a table.
 * @param children {ReactNode} Rows of the body. Native: a string child is wrapped in a `Text`.
 * @param id {string} Id of the element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param color {TrilogyColor | TrilogyColorValues} Text color of the body.
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the body.
 * @param testId {string} Test id set as `data-testid` on the `tbody`.
 * @param className {string} Additional CSS classes on the `tbody`.
 */
const TableBody = forwardRef<TableBodyRef, TableBodyProps>(({ className, id, color, backgroundColor, testId, ...others }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  const classes = hashClass(
    styled,
    clsx(
      className,
      backgroundColor && has(getBackgroundClassName(backgroundColor)),
      color && is(getColorClassName(color)),
    ),
  )
  return <tbody ref={ref} id={id} className={classes} data-testid={testId} {...others} />
})

TableBody.displayName = ComponentName.TableBody
export default TableBody
