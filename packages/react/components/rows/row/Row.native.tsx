import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { RowNativeRef, RowProps } from '@/components/rows/row/RowProps'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * Row Component
 * Item of a Rows container, grows to fill the available space unless narrow.
 * @param children {ReactNode} Row content
 * @param narrow {boolean} Keeps the row at its content size instead of growing
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Row = forwardRef<RowNativeRef, RowProps>(({ children, narrow, ...others }, ref): JSX.Element => {
  const styles = memoStyles({
    row: {
      flexGrow: (narrow && 0) || 1,
      flexShrink: 1,
    },
  })

  return (
    <View ref={ref} style={styles.row} {...others}>
      {children}
    </View>
  )
})

Row.displayName = ComponentName.Row

export default Row
