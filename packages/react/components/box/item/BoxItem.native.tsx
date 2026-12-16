import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { BoxItemNativeRef, BoxItemProps } from '@/components/box/item/BoxItemProps'

/**
 * BoxItem Component
 * Row item inside a Box.
 * @param children {ReactNode} Item content.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param size {BoxItemSize | BoxItemSizeValues} Item height in pixels (SMALL=16|MEDIUM=32|LARGE=64|HUGE=96). Default: 48. NONE (0) also falls back to 48.
 */
const BoxItem = forwardRef<BoxItemNativeRef, BoxItemProps>(({ children, size, testId, ...others }, ref): JSX.Element => {
  const height = Number(size) || 48
  const styles = memoStyles({
    boxItem: {
      height: height,
      alignItems: 'center',
      alignContent: 'center',
      flexWrap: 'wrap',
      flex: 1,
    },
  })

  return (
    <View ref={ref} style={[styles.boxItem]} testID={testId} {...others}>
      {children}
    </View>
  )
})

BoxItem.displayName = ComponentName.BoxItem

export default BoxItem
