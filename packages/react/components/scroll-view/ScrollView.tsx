import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { ScrollDirectionEnum } from '@/objects/facets/ScrollDirection'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { ScrollViewProps, ScrollViewRef } from '@/components/scroll-view/ScrollViewProps'

/**
 * ScrollView Component
 * Scrollable container, vertical by default or horizontal.
 * @param children {ReactNode} Scrollable content
 * @param scrollDirection {ScrollDirectionEnum | ScrollDirectionEnumValues} Scroll direction (VERTICAL|HORIZONTAL)
 * @param id {string} Id set on the root element on Web, used as `testID` of the scroll view on Native
 * @param className {string} No effect: declared in the props but not read by the Web or Native component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid` on the root element
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param footer {ReactNode} Footer fixed at the bottom of the scroll view
 * @param bounce {boolean} Enables the bounce effect when scrolling past the content (iOS and Android)
 * @param centerContent {boolean} Centers the content vertically in the scroll view
 * @param refresh {boolean} Enables pull-to-refresh
 * @param refreshControlColor {TrilogyColor | TrilogyColorValues} Color of the refresh indicator
 * @param onRefresh {() => void} Called when the user triggers a pull-to-refresh; the indicator stops after 2 seconds
 */
const ScrollView = forwardRef<ScrollViewRef, ScrollViewProps>(
  ({ id, scrollDirection, children, testId }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    const scrollDirectionClassName = () => {
      switch (scrollDirection) {
        case ScrollDirectionEnum?.HORIZONTAL:
          return is('horizontal')
        case ScrollDirectionEnum?.VERTICAL:
          return is('vertical')
        default:
          return ''
      }
    }

    const classes = hashClass(styled, clsx('scroll-view', scrollDirection && scrollDirectionClassName()))
    return (
      <div ref={ref} className={classes} id={id} data-testid={testId}>
        {children}
      </div>
    )
  },
)

ScrollView.displayName = ComponentName.ScrollView
export default ScrollView
