import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { BoxTableContainerNativeRef, BoxTableContainerProps } from '@/components/box/table-container/BoxTableContainerProps'

/**
 * BoxTableContainer Component
 * Box-styled wrapper for a table.
 * @param children {string | ReactNode} Table content.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const boxTableContainer = forwardRef<BoxTableContainerNativeRef, BoxTableContainerProps>(
  ({ children, testId, ...others }, ref): JSX.Element => {
    const styles = memoStyles({
      boxTableContainer: {},
    })

    return (
      <View ref={ref} style={[styles.boxTableContainer]} {...others} testID={testId}>
        {children}
      </View>
    )
  },
)

boxTableContainer.displayName = ComponentName.BoxTableContainer

export default boxTableContainer
