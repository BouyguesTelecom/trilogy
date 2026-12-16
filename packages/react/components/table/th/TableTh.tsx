import { forwardRef } from 'react'
import clsx from 'clsx'
import { TableThProps, TableThRef } from '@/components/table/th/TableThProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * TableTh Component
 * Header cell of a table row.
 * @param children {ReactNode} Cell content. Native: always rendered as text with `String(children)`.
 * @param id {string} Id of the cell.
 * @param onClick {(event?: OnClickEvent) => void} Called when the cell is clicked or pressed.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param rowSpan {number} Number of rows the cell spans.
 * @param colSpan {number} Number of columns the cell spans.
 * @param testId {string} Test id set as `data-testid` on the `th`.
 * @param className {string} Additional CSS classes on the `th`.
 */
const TableTh = forwardRef<TableThRef, TableThProps>(({ className, id, colSpan, rowSpan, testId, ...others }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()

  const classes = hashClass(styled, clsx(className))
  return <th ref={ref} id={id} className={classes} colSpan={colSpan} rowSpan={rowSpan} data-testid={testId} {...others} />
})

TableTh.displayName = ComponentName.TableTh
export default TableTh
