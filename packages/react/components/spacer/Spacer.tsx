import { forwardRef } from 'react'
import { SpacerProps, SpacerRef } from '@/components/spacer/SpacerProps'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * Spacer Component
 * Adds vertical or horizontal empty space.
 * @param size {SpacerSize} Size of the space in pixels (ZERO=0|ONE=4|TWO=8|THREE=12|FOUR=16|FIVE=24|SIX=32|SEVEN=40|EIGHT=48|NINE=56|TEN=64)
 * @param horizontal {boolean} Applies the space as a left margin instead of a top margin. Default: false
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param id {string} Id set on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Spacer = forwardRef<SpacerRef, SpacerProps>(({ size, horizontal, className, id, testId }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  const styles = {
    spacer: {
      marginLeft: horizontal ? `${size}px` : '0px',
      marginTop: !horizontal ? `${size}px` : '0px',
    },
  }
  const classes = hashClass(styled, clsx(className))

  return <div ref={ref} id={id} style={styles.spacer} data-testid={testId} className={classes} />
})

Spacer.displayName = ComponentName.Spacer
export default Spacer
