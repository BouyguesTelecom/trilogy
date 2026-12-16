import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useEffect, useState, MouseEvent as ReactMouseEvent, forwardRef } from 'react'
import { SegmentControlItemProps, SegmentControlItemRef } from '@/components/segment-control/item/SegmentControlItemProps'

/**
 * SegmentControlItem Component
 * Single segment of a SegmentControl.
 * @param children {ReactNode} Segment content; Native renders it only when it is a string
 * @param active {boolean} Marks the segment as active
 * @param disabled {boolean} Disables the segment
 * @param onClick {ClickEvent} Called with the click event when the segment is clicked; not called when disabled on Native
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const SegmentControlItem = forwardRef<SegmentControlItemRef, SegmentControlItemProps>(
  ({ active, onClick, disabled, className, id, children, testId, ...others }, ref): JSX.Element => {
    const [activeItem, setActiveItem] = useState<boolean>(active || false)
    const { styled } = useTrilogyContext()

    useEffect(() => {
      setActiveItem(active || false)
    }, [active])

    return (
      <button
        data-testid={testId}
        type='button'
        ref={ref}
        id={id}
        disabled={disabled}
        className={hashClass(styled, clsx('segmented-control-item', className, { 'is-active': activeItem }))}
        onClick={(e: ReactMouseEvent) => {
          const target = e.target as HTMLFormElement
          setActiveItem(active || false)
          target.active = active
          if (onClick) {
            onClick(e)
          }
        }}
        {...others}
      >
        {children}
      </button>
    )
  },
)

SegmentControlItem.displayName = ComponentName.SegmentControlItem
export default SegmentControlItem
