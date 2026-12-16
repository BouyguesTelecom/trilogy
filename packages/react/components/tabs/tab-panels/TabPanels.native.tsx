import { ComponentName } from '@/components/enumsComponentsName'
import { TabsContext } from '@/components/tabs/context'
import TabPanel from '@/components/tabs/tab-panels/tab-panel'
import { TabPanelsNativeRef, TabPanelsProps } from '@/components/tabs/tab-panels/TabPanelsProps'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { Children, forwardRef, isValidElement, useContext } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'

/**
 * TabPanels Component
 * Container of the TabPanel elements, one per tab.
 * @param children {ReactNode} TabPanel elements; other children are not rendered.
 * @param id {string} Id of the container.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid` on the container.
 * @param className {string} Additional CSS classes on the container.
 */
const TabPanels = forwardRef<TabPanelsNativeRef, TabPanelsProps>(({ children, ...others }, ref) => {
  const { inverted } = useContext(TabsContext)

  const styles = memoStyles({
    tabPanels: {
      paddingVertical: 8,
      backgroundColor: getColorStyle(inverted ? TrilogyColor.MAIN : 'transparent'),
    },
  })
  return (
    <View ref={ref} style={styles.tabPanels} {...others}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return false
        return <TabPanel {...child.props} index={index} />
      })}
    </View>
  )
})

TabPanels.displayName = ComponentName.TabPanels
export default TabPanels
