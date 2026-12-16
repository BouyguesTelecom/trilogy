import { ContainerNativeRef, ContainerProps } from '@/components/container/ContainerProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { SpacerSize } from '@/components/spacer/SpacerEnum'
import { forwardRef } from 'react'
import { StyleSheet, View } from 'react-native'

/**
 * Container Component
 * Layout wrapper that holds the page content.
 * @param children {ReactNode} Container child elements
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute (`nativeID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param medium {boolean} Deprecated: use size="sm" instead (same 960px max-width)
 * @param size {ContainerSizes | `${ContainerSizes}`} Container max-width (sm|md|lg): 960px, 1120px or 1340px
 */
const Container = forwardRef<ContainerNativeRef, ContainerProps>(({ children, testId, ...others }, ref): JSX.Element => {
  return (
    <View  testID={testId} ref={ref} style={styles.container} {...others}>
      {children}
    </View>
  )
})

Container.displayName = ComponentName.Container
export default Container

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    flex: 0,
    padding: SpacerSize.FIVE,
  },
})
