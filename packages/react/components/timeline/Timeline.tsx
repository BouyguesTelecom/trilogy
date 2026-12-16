import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { TimelineProps, TimelineRef } from '@/components/timeline/TimelineProps'

/**
 * Timeline Component
 * Vertical or horizontal sequence of timeline items.
 * @param children {ReactNode} Timeline items
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param horizontal {boolean} Lays the timeline out horizontally
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 */
const Timeline = forwardRef<TimelineRef, TimelineProps>(
  ({ className, id, horizontal, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('timeline', horizontal && is('horizontal'), className))

    return <div ref={ref} id={id} className={classes} data-testid={testId} {...others} />
  },
)

Timeline.displayName = ComponentName.Timeline
export default Timeline
