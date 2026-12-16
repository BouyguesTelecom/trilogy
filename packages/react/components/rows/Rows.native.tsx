import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { RowsNativeRef, RowsProps } from '@/components/rows/RowsProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { ColumnsGapValue, GapSize } from '@/components/columns/ColumnsTypes'

/**
 * Rows Component
 * Vertical container stacking Row elements with a configurable gap.
 * @param children {ReactNode} Rows content
 * @param gap {GapSize} Gap size between rows (0 to 10). Native default: 16px; Web default: the stylesheet gap
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Rows = forwardRef<RowsNativeRef, RowsProps>(({ children, gap, ...others }, ref): JSX.Element => {
  const realGap = (typeof gap === 'undefined' && 16) || ColumnsGapValue[gap as GapSize]
  const styles = memoStyles({
    rows: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      gap: realGap,
    },
  })

  return (
    <View ref={ref} style={styles.rows} {...others}>
      {children}
    </View>
  )
})

Rows.displayName = ComponentName.Rows

export default Rows
