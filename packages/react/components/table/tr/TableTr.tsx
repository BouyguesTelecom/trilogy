import { forwardRef } from "react"
import clsx from "clsx"
import { TableTrProps, TableTrRef } from "@/components/table/tr/TableTrProps"
import { hashClass } from "@/helpers/hashClassesHelpers"
import { is } from "@/services/classify"
import { useTrilogyContext } from "@/context/TrilogyContext"
import { getColorClassName } from "@/objects/facets/Color"
import { ComponentName } from "@/components/enumsComponentsName"

/**
 * TableTr Component
 * Row of a table, optionally expandable to reveal additional content.
 * @param children {ReactNode} Cells of the row.
 * @param expandable {boolean} Marks the row as expandable. Web: adds the expandable class only. Native: pressing the row toggles the `expanded` content.
 * @param expanded {boolean | ReactNode | string} Web: when truthy, adds the expanded class. Native: content (string or element) shown under the row once toggled.
 * @param onClick {(event?: OnClickEvent) => void} Called when the row is clicked. Native: has no effect when `expandable` is set.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param expansion {boolean} Marks the row as an expansion row.
 * @param color {TrilogyColor | TrilogyColorValues} Highlight color class of the row.
 * @param testId {string} Test id set as `data-testid` on the `tr`.
 * @param id {string} Id of the `tr`.
 * @param className {string} Additional CSS classes on the `tr`.
 */
const TableTr = forwardRef<TableTrRef, TableTrProps>(({
  className,
  id,
  expandable,
  expanded,
  expansion,
  color,
  testId,
  ...others
}, ref): JSX.Element => {
  const { styled } = useTrilogyContext()

  const classes = hashClass(
    styled,
    clsx(
      className,
      expandable && is("expandable"),
      expanded && is("expanded"),
      expansion && is("expansion"),
      color && getColorClassName(color)
    )
  )

  return <tr ref={ref} id={id} className={classes} data-testid={testId} {...others} />
})

TableTr.displayName = ComponentName.TableTr
export default TableTr
