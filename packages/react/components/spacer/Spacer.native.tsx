import { forwardRef } from "react"
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { SpacerNativeRef, SpacerProps } from "@/components/spacer/SpacerProps"
import { ComponentName } from "@/components/enumsComponentsName"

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
const Spacer = forwardRef<SpacerNativeRef, SpacerProps>(({ size, horizontal }, ref): JSX.Element => {
  const styles = memoStyles({
    spacer: {
      marginLeft: (horizontal && parseInt(size.toString())) || 0,
      marginTop: (!horizontal && parseInt(size.toString())) || 0,
    },
  })
  return <View ref={ref} style={styles.spacer} />
})

Spacer.displayName = ComponentName.Spacer

export default Spacer
