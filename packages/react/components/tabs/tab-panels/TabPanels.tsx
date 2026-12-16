import { ComponentName } from '@/components/enumsComponentsName'
import TabPanel from '@/components/tabs/tab-panels/tab-panel'
import { TabPanelsProps, TabPanelsRef } from '@/components/tabs/tab-panels/TabPanelsProps'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { Children, forwardRef, isValidElement } from 'react'

/**
 * TabPanels Component
 * Container of the TabPanel elements, one per tab.
 * @param children {ReactNode} TabPanel elements; other children are not rendered.
 * @param id {string} Id of the container.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid` on the container.
 * @param className {string} Additional CSS classes on the container.
 */
const TabPanels = forwardRef<TabPanelsRef, TabPanelsProps>(({ children, className, id, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()
  const classes = hashClass(styled, clsx('tab-panels', className))

  return (
    <div ref={ref} id={id} data-testid={testId} className={classes} {...others}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return false
        return <TabPanel {...child.props} index={index} />
      })}
    </div>
  )
})

TabPanels.displayName = ComponentName.TabPanels
export default TabPanels
