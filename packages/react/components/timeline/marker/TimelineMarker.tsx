import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { TimelineMarkerRef, TimelineMarkerWebProps } from '@/components/timeline/marker/TimelineMarkerProps'

/**
 * Timeline Marker Component
 * Circular icon marker of a timeline item, whose color follows the item state on Native.
 * @param iconName {IconName} Icon name, for example IconName.CHECK
 * @param accessibilityLabel {string} Accessibility label, not applied: Web forwards it to a div that does not understand it and Native does not read it
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param iconClassname {string} Additional CSS classes for the icon
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 */
const TimelineMarker = forwardRef<TimelineMarkerRef, TimelineMarkerWebProps>(
  ({ className, id, iconClassname, iconName, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('timeline-marker', is('icon'), className))
    const iconClasses = clsx(iconClassname)

    return (
      <div ref={ref} id={id} className={classes} data-testid={testId} {...others}>
        <div className='card-header-icon'>
          <Icon className={iconClasses} name={iconName} size={IconSize.SMALL} />
        </div>
      </div>
    )
  },
)

TimelineMarker.displayName = ComponentName.TimelineMarker
export default TimelineMarker
