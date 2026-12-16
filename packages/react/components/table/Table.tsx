import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { TableBorderEnum, TableProps, TableRef } from '@/components/table/TableProps'

/**
 * Table Component
 * Container that displays data in rows and columns.
 * @param children {ReactNode} Table content (`TableHead`, `TableBody`).
 * @param border {TableBorderEnum} Border style (ALL|INNER|LINES). Web: default LINES. Native: only ALL draws a border, other values and no value draw none.
 * @param id {string} Id of the table element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param striped {boolean} Alternates the background of the rows.
 * @param compact {boolean} Reduces the cell spacing.
 * @param fullwidth {boolean} Makes the table take the full width.
 * @param testId {string} Test id set as `data-testid` on the table.
 * @param className {string} Additional CSS classes on the table.
 */
const Table = forwardRef<TableRef, TableProps>(
  (
    { className, id, fullwidth, border = TableBorderEnum.LINES, striped, compact, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'table',
        fullwidth && is('fullwidth'),
        border && border !== TableBorderEnum.LINES && has(`border-${border}`),
        striped && is('striped'),
        compact && is('compact'),
        className,
      ),
    )

    return <table ref={ref} id={id} className={classes} data-testid={testId} {...others} />
  },
)

Table.displayName = ComponentName.Table
export default Table
