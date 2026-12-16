import { forwardRef } from "react"
import { Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { TableHeadNativeRef, TableHeadProps } from "@/components/table/head/TableHeadProps"
import { ComponentName } from "@/components/enumsComponentsName"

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
const TableHead = forwardRef<TableHeadNativeRef, TableHeadProps>(({ children, ...others }, ref): JSX.Element => {
  const styles = memoStyles({
    head: {
      width: "100%",
      flexDirection: "row",
    },
  })

  return (
    <View ref={ref} style={styles.head} {...others}>
      {children && typeof children.valueOf() === "string" ? (
        <Text>{String(children)}</Text>
      ) : (
        children
      )}
    </View>
  )
})

TableHead.displayName = ComponentName.TableHead

export default TableHead
