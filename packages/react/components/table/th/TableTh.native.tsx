import { forwardRef } from "react"
import { memoStyles } from '@/helpers/memoStyles'
import { TableThNativeRef, TableThProps } from "@/components/table/th/TableThProps"
import { View } from "@/components/view"
import { Text } from "@/components/text"
import { getColorStyle, TrilogyColor } from "@/objects/facets/Color"
import { TypographyBold } from "@/objects/Typography/TypographyBold"
import { ComponentName } from "@/components/enumsComponentsName"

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
const TableTh = forwardRef<TableThNativeRef, TableThProps>(({ children, ...others }, ref): JSX.Element => {
  const styles = memoStyles({
    tableTh: {
      flexDirection: "column",
      flex: 1,
      backgroundColor: getColorStyle(TrilogyColor.NEUTRAL_FADE),
      padding: 10,
      borderRightColor: getColorStyle(TrilogyColor.STROKE_FADE),
      borderRightWidth: 0.2,
    },
    title: {
      fontSize: 14,
      fontWeight: "bold",
    },
  })

  return (
    <View ref={ref} style={styles.tableTh} {...others}>
      <Text typo={[TypographyBold.TEXT_WEIGHT_SEMIBOLD]} style={styles.title}>
        {String(children)}
      </Text>
    </View>
  )
})

TableTh.displayName = ComponentName.TableTh

export default TableTh
