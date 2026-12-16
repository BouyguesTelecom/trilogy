import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getAlignClassName } from '@/objects/facets/Alignable'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { FlexItemProps, FlexItemRef } from '@/components/flex-box/flex-item/FlexItemProps'

/**
 * FlexItem Component
 * Child of a FlexBox that defines its own width and vertical alignment.
 * @param children {ReactNode} FlexItem content
 * @param size {FlexSize | FlexItemSize} Item width in 12 columns (FlexItemSize 1-12) or a responsive object. Web: `mobile|tablet|touch|desktop|widescreen|fullhd`. Native: only a number or `mobile` is read.
 * @param narrow {boolean} Sizes the item to its content instead of filling the available space
 * @param verticalAlign {Alignable | AlignableValues | Align | AlignValues} Vertical alignment of the item (Align: CENTER|START|END|STRETCH, plus deprecated ALIGNED_* values). Native: default START, STRETCH falls back to START.
 * @param align {Alignable | AlignableValues | Align | AlignValues} Declared by `AlignableProps` but not read by FlexItem: no effect.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const FlexItem = forwardRef<FlexItemRef, FlexItemProps>(
  ({ className, id, size, narrow, verticalAlign, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()

    const isNumber = typeof size === 'number'
    const classes = hashClass(
      styled,
      clsx(
        'flex-item',
        size && isNumber && is(`${size}`),
        size && !isNumber && size?.desktop && is(`${size.desktop}-desktop`),
        size && !isNumber && size?.mobile && is(`${size.mobile}-mobile`),
        size && !isNumber && size?.tablet && is(`${size.tablet}-tablet`),
        size && !isNumber && size?.touch && is(`${size.touch}-touch`),
        size && !isNumber && size?.widescreen && is(`${size.widescreen}-widescreen`),
        size && !isNumber && size?.fullhd && is(`${size.fullhd}-fullhd`),
        narrow && is('narrow'),
        verticalAlign && is(getAlignClassName(verticalAlign)),
        className,
      ),
    )

    return <div ref={ref} id={id} className={classes} data-testid={testId} {...others} />
  },
)
FlexItem.displayName = ComponentName.FlexItem
export default FlexItem
