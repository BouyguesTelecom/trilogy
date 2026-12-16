import { forwardRef } from "react"
import { Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { TableBodyNativeRef, TableBodyProps } from "@/components/table/body/TableBodyProps"
import { ComponentName } from "@/components/enumsComponentsName"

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
const TableBody = forwardRef<TableBodyNativeRef, TableBodyProps>(({ children, ...others }, ref): JSX.Element => {
  const styles = memoStyles({
    body: {
      display: "flex",
      flexDirection: "column",
      flex: 1,
    },
  })

  return (
    <View ref={ref} style={styles.body} {...others}>
      {children && typeof children.valueOf() === "string" ? (
        <Text>{String(children)}</Text>
      ) : (
        children
      )}
    </View>
  )
})

TableBody.displayName = ComponentName.TableBody

export default TableBody
