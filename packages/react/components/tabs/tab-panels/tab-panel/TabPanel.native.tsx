import { ComponentName } from '@/components/enumsComponentsName'
import { TabsContext } from '@/components/tabs/context'
import { TabPanelNativeRef, TabPanelProps } from '@/components/tabs/tab-panels/tab-panel/TabPanelProps'
import { forwardRef, useContext, useEffect, useRef } from 'react'
import { Animated, StyleSheet } from 'react-native'

/**
 * TabPanel Component
 * Content shown when its tab is active; the other panels are hidden.
 * @param children {ReactNode} Content of the panel.
 * @param id {string} Id of the panel element.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes on the panel.
 */
const TabPanel = forwardRef<TabPanelNativeRef, TabPanelProps>(({ children, testId, ...others }, ref) => {
  const { index, ...props } = others as any
  const { activeIndex } = useContext(TabsContext)
  const opacity = useRef(new Animated.Value(0)).current

  const styles = StyleSheet.create({
    tabPanel: {
      display: activeIndex !== index ? 'none' : 'flex',
      opacity: opacity,
    },
  })

  useEffect(() => {
    if (activeIndex === index) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start()
    } else {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start()
    }
  }, [activeIndex, index, opacity])

  return (
    <Animated.View ref={ref} style={styles.tabPanel} {...props} testID={testId}>
      {children}
    </Animated.View>
  )
})

TabPanel.displayName = ComponentName.TabPanel
export default TabPanel
