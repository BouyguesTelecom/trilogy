import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { TimelineMarkerRef } from '@/components/timeline/marker/TimelineMarkerProps'
import { TimelineItemWebProps } from '@/components/timeline/item/TimelineItemProps'

/**
 * Timeline Item Component
 * Single step of a timeline, with a done, active or cancel state.
 * @param children {ReactNode} Item content
 * @param done {boolean} Marks the item as done
 * @param active {boolean} Marks the item as active
 * @param cancel {boolean} Marks the item as cancelled
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 */
const TimelineItem = forwardRef<TimelineMarkerRef, TimelineItemWebProps>(
  ({ className, id, done, active, cancel, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(
      styled,
      clsx('timeline-item', done && 'done', active && 'active', cancel && 'cancel', className),
    )
    return <div ref={ref} id={id} className={classes} data-testid={testId} {...others} />
  },
)

TimelineItem.displayName = ComponentName.TimelineItem
export default TimelineItem
