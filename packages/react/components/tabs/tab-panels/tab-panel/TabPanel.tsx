import { ComponentName } from '@/components/enumsComponentsName'
import { TabsContext } from '@/components/tabs/context'
import { TabPanelProps, TabPanelRef } from '@/components/tabs/tab-panels/tab-panel/TabPanelProps'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef, useContext } from 'react'

/**
 * TabPanel Component
 * Content shown when its tab is active; the other panels are hidden.
 * @param children {ReactNode} Content of the panel.
 * @param id {string} Id of the panel element.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes on the panel.
 */
const TabPanel = forwardRef<TabPanelRef, TabPanelProps>(({ children, className, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()
  const { index, ...props } = others as any
  const { activeIndex } = useContext(TabsContext)

  const classes = hashClass(styled, clsx('tab-panel', index === activeIndex && is('active'), className))

  return (
    <div ref={ref} data-testid={testId} className={classes} {...props}>
      {children}
    </div>
  )
})

TabPanel.displayName = ComponentName.TabPanel
export default TabPanel
