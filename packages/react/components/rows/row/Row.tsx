import { forwardRef } from 'react'
import { RowProps, RowRef } from '@/components/rows/row/RowProps'
import { is } from '@/services/classify'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * Row Component
 * Item of a Rows container, grows to fill the available space unless narrow.
 * @param children {ReactNode} Row content
 * @param narrow {boolean} Keeps the row at its content size instead of growing
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Row = forwardRef<RowRef, RowProps>(({ className, id, narrow, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()
  const classes = hashClass(styled, clsx('row', narrow && is('narrow'), className))
  return <div ref={ref} id={id} className={classes} data-testid={testId} {...others} />
})

Row.displayName = ComponentName.Row
export default Row
