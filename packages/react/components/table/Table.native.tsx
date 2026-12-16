import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { TableBorderEnum, TableNativeRef, TableProps } from '@/components/table/TableProps'
import { ComponentName } from '@/components/enumsComponentsName'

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
const Table = forwardRef<TableNativeRef, TableProps>(({ children, border, ...others }, ref): JSX.Element => {
  const borderColor = getColorStyle(TrilogyColor.STROKE_FADE)

  const styles = memoStyles({
    table: {
      width: '100%',
      backgroundColor: 'transparent',
    },
    bordered: {
      borderWidth: 1,
      borderColor: borderColor,
    },
    noBorder: {
      borderWidth: 0,
      borderColor: 'transparent',
    },
  })

  return (
    <View
      ref={ref}
      style={[border === TableBorderEnum.ALL && styles.bordered, !border && styles.noBorder, styles.table]}
      {...others}
    >
      {children}
    </View>
  )
})

Table.displayName = ComponentName.Table

export default Table
