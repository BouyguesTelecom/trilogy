import clsx from 'clsx'
import { RefObject, forwardRef } from 'react'

import { ContainerProps, ContainerRef } from '@/components/container/ContainerProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'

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
const Container = forwardRef<ContainerRef, ContainerProps>(
  ({ className, id, medium, testId, size, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('container', medium && is('medium'), size && `size-${size}`, className))

    return (
      <div ref={ref as RefObject<HTMLDivElement>} id={id} className={classes} data-testid={testId} {...others} />
    )
  },
)

Container.displayName = ComponentName.Container
export default Container
