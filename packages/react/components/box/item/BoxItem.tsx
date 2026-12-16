import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { BoxItemProps, BoxItemRef } from '@/components/box/item/BoxItemProps'

/**
 * BoxItem Component
 * Row item inside a Box.
 * @param children {ReactNode} Item content.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param size {BoxItemSize | BoxItemSizeValues} Item height in pixels (SMALL=16|MEDIUM=32|LARGE=64|HUGE=96). Default: 48. NONE (0) also falls back to 48.
 */
const BoxItem = forwardRef<BoxItemRef, BoxItemProps>(
  ({ className, id, children, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    return (
      <div ref={ref} id={id} className={hashClass(styled, clsx('box-item', className))} data-testid={testId} {...others}>
        {children}
      </div>
    )
  },
)

BoxItem.displayName = ComponentName.BoxItem
export default BoxItem
