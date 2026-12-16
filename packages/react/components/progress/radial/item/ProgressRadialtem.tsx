import { ProgressRadialItemProps } from '@/components/progress/radial/item/ProgressRadialItemProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useTrilogyContext } from '@/context/TrilogyContext'

/**
 * ProgressRadialItem Component
 * Slice of a radial progress, colored with the given color.
 * @param children {ReactNode} No effect: not rendered by the component
 * @param percent {number} No effect: not read by the component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param color {'secondary' | 'warning' | 'empty' | 'tertiary' | TrilogyColor} Color of the slice, used in its `progress-circle-background-<color>` class
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ProgressRadialItem = ({ color, className, id }: ProgressRadialItemProps): JSX.Element => {
  const { styled } = useTrilogyContext()
  const classes = hashClass(styled, clsx(`progress-circle-slice progress-circle-background-${color}`, className))

  return <div id={id} className={classes}></div>
}

export default ProgressRadialItem
