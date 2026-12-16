import { forwardRef } from "react"
import { Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { TableTdNativeRef, TableTdProps } from "@/components/table/td/TableTdProps"
import { getColorStyle, TrilogyColor } from "@/objects/facets/Color"
import { ComponentName } from "@/components/enumsComponentsName"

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
const TableTd = forwardRef<TableTdNativeRef, TableTdProps>(({ children, ...others }, ref): JSX.Element => {
  const styles = memoStyles({
    table: {
      flexDirection: "column",
      flex: 1,
      padding: 10,
      borderBottomWidth: 0.2,
      borderRightWidth: 0.2,
      borderBottomColor: getColorStyle(TrilogyColor.STROKE_FADE),
      borderRightColor: getColorStyle(TrilogyColor.STROKE_FADE),
    },
    text: {
      color: getColorStyle(TrilogyColor.MAIN),
    },
  })

  return (
    <View ref={ref} style={styles.table} {...others}>
      {children && typeof children.valueOf() === "string" ? (
        <Text style={styles.text}>{String(children)}</Text>
      ) : (
        children
      )}
    </View>
  )
})

TableTd.displayName = ComponentName.TableTd

export default TableTd
