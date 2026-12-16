import { useState, forwardRef, isValidElement } from 'react'
import { TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { TableTrNativeRef, TableTrPropsNative } from '@/components/table/tr/TableTrProps'
import { View } from '@/components/view'
import { Text, TextLevels } from '@/components/text'
import { ComponentName } from '@/components/enumsComponentsName'
import { getColorStyle, TrilogyColor } from '@/components/../objects'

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
const TableTr = forwardRef<TableTrNativeRef, TableTrPropsNative>(({
  children,
  expandable,
  expanded,
  ...others
}, ref): JSX.Element => {
  const [isExpanded, setIsExpended] = useState<boolean>(false)

  const styles = memoStyles({
    tableTr: {
      flexDirection: "row",
      flex: 1,
    },
    expendable: {
      width: "100%",
      backgroundColor: getColorStyle(TrilogyColor.NEUTRAL_FADE),
      padding: 10,
    },
  })

  const handleExpendedContent = () => {
    setIsExpended(!isExpanded)
  }

  if (expandable) {
    return (
      <View ref={ref}>
        <TouchableOpacity
          onPress={() => handleExpendedContent()}
          style={styles.tableTr}
          {...others}
        >
          {children}
        </TouchableOpacity>
        {isExpanded && expanded && typeof expanded.valueOf() === "string" && (
          <View style={styles.expendable}>
            <Text level={TextLevels.FOUR}>{String(expanded)}</Text>
          </View>
        )}
        {isExpanded && expanded && isValidElement(expanded) && (
          <View style={styles.expendable}>{expanded}</View>
        )}
      </View>
    )
  }

  return (
    <View ref={ref} style={styles.tableTr} {...others}>
      {children}
    </View>
  )
})

TableTr.displayName = ComponentName.TableTr

export default TableTr
