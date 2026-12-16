import { forwardRef } from 'react'
import clsx from 'clsx'
import { TableTdProps, TableTdRef } from '@/components/table/td/TableTdProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * TableTd Component
 * Data cell of a table row.
 * @param children {ReactNode} Cell content. Native: a string child is wrapped in a `Text`.
 * @param id {string} Id of the cell.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param rowSpan {number} Number of rows the cell spans.
 * @param colSpan {number} Number of columns the cell spans.
 * @param onClick {(event?: OnClickEvent) => void} Called when the cell is clicked.
 * @param testId {string} Test id set as `data-testid` on the `td`.
 * @param className {string} Additional CSS classes on the `td`.
 */
const TableTd = forwardRef<TableTdRef, TableTdProps>(({ className, id, rowSpan, colSpan, testId, ...others }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()

  const classes = hashClass(styled, clsx(className))
  return <td ref={ref} id={id} className={classes} rowSpan={rowSpan} colSpan={colSpan} data-testid={testId} {...others} />
})

TableTd.displayName = ComponentName.TableTd
export default TableTd
