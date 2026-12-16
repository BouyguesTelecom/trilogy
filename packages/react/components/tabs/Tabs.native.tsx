import { ComponentName } from '@/components/enumsComponentsName'
import { TabsNativeRef, TabsProps } from '@/components/tabs/TabsProps'
import { TabsContext } from '@/components/tabs/context'
import { forwardRef, useEffect, useState } from 'react'
import { View } from 'react-native'

/**
 * Tabs Component
 * Container that groups a TabList and its TabPanels and tracks the active tab.
 * @param children {ReactNode | string} Content of the tabs (TabList and TabPanels).
 * @param activeIndex {number} Index of the active tab, updated whenever the prop changes. Default: 0.
 * @param inverted {boolean} Applies the inverted color scheme to the tabs.
 * @param fullwidth {boolean} Tabs take the full width. Native: tabs share the space equally and the list does not scroll.
 * @param align {Align | AlignValues | Alignable | AlignableValues} Has no effect: it is not read by the component on either platform.
 * @param verticalAlign {Align | AlignValues | Alignable | AlignableValues} Has no effect: it is not read by the component on either platform.
 * @param onClick {(event?: OnClickEvent) => void} Has no effect: it is not read by the component on either platform.
 * @param accessibilityLabel {string} Has no effect: it is not forwarded to the rendered element on either platform.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param small {boolean} Small tabs (smaller icons and scroll arrows).
 * @param testId {string} Test id set as `data-testid` on the root element.
 * @param id {string} Id of the root element.
 * @param className {string} Additional CSS classes on the root element.
 */
const Tabs = forwardRef<TabsNativeRef, TabsProps>(({ children, activeIndex, inverted, fullwidth }, ref) => {
  const [currentIndex, setCurrentIndex] = useState<number>(activeIndex || 0)
  const [isInverted, setIsInverted] = useState<boolean>(inverted || false)

  useEffect(() => {
    activeIndex !== undefined && setCurrentIndex(activeIndex)
  }, [activeIndex])

  useEffect(() => {
    setIsInverted(inverted || false)
  }, [inverted])

  return (
    <TabsContext.Provider
      value={{
        activeIndex: currentIndex,
        inverted: isInverted,
        setInverted: setIsInverted,
        setActiveIndex: setCurrentIndex,
        fullwidth,
      }}
    >
      <View ref={ref}>{children}</View>
    </TabsContext.Provider>
  )
})

Tabs.displayName = ComponentName.Tabs
export default Tabs
