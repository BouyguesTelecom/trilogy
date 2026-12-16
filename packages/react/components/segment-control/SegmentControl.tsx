import { useState, MouseEvent as ReactMouseEvent, ReactNode, cloneElement, forwardRef, useEffect } from 'react'
import SegmentControlItem from '@/components/segment-control/item'
import { SegmentControlProps, SegmentControlRef } from '@/components/segment-control/SegmentControlProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { getJustifiedClassName } from '@/objects/facets/Justifiable'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * SegmentControl Component
 * Group of mutually exclusive segments, one of them being active.
 * @param children {ReactNode} SegmentControlItem elements (or strings); Native renders only the first 5
 * @param activeIndex {number} Index of the initially active segment. Default: 0
 * @param onClick {ClickEvent} Called with the click event when a segment is clicked
 * @param id {string} Id set on the root element (on the inner container on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {AlignableProps['align']} Horizontal alignment of the segments (START|CENTER|END, or the deprecated ALIGNED_ values)
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const SegmentControl = forwardRef<SegmentControlRef, SegmentControlProps>(({ className, id, onClick, children, activeIndex, align, testId, ...others }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()

  const classes = hashClass(styled, clsx('segmented-control', align && getJustifiedClassName(align), className))
  const [activateIndex, setActivateIndex] = useState<number>(activeIndex || 0)

  const isActive = (index: number, childPropsActive: ReactNode) => {
    if (typeof childPropsActive !== 'undefined' && !activateIndex) {
      return childPropsActive
    }
    if (index === activateIndex) {
      return true
    }
  }

  const toggleActive = (e: ReactMouseEvent, index: number) => {
    setActivateIndex(index)
    if (onClick) onClick(e)
  }

  useEffect(() => {
    setActivateIndex(activateIndex)
  }, [activateIndex])

  return (
    <div ref={ref} id={id} className={classes} data-testid={testId} {...others}>
      {children &&
        Array.isArray(children) &&

        children.map((child: any, index: number) => {
          const props = {
            active: Boolean(isActive(index, child.props.active)) || false,
            disabled: child.props.disabled,
            key: index,
            onClick: (event: ReactMouseEvent) => {
              toggleActive(event, index)
              if (child) {
                if (child.props.onClick) {
                  child.props.onClick(event)
                }
              }
            },
          }

          return child && typeof child.valueOf() === 'string' ? (
            <SegmentControlItem
              disabled={props.disabled}
              active={props.active}
              key={props.key}
              onClick={(e: unknown) => onClick?.(e)}
            >
              {child}
            </SegmentControlItem>
          ) : (
            cloneElement(child, props)
          )
        })}
    </div>
  )
})

SegmentControl.displayName = ComponentName.SegmentControl
export default SegmentControl
