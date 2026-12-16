import { AutoLayoutWrapper } from '@/components/autolayout'
import { SpacingMatrix, SpacingMatrixMode } from '@/components/autolayout/SpacingMatrix'
import { ComponentName } from '@/components/enumsComponentsName'
import { SpacerSize } from '@/components/spacer'
import { Text } from '@/components/text'
import { forwardRef } from 'react'
import type { RadioListNativeRef, RadioListProps } from '@/components/radio/list/RadioListProps'
import {  } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { isRequiredChild } from '@/helpers/require'
import { TypographyColor } from '@/objects/Typography/TypographyColor'

const { THREE, TWO } = SpacerSize
const { INSERT_SPACE_BETWEEN } = SpacingMatrixMode

const SPACING_MATRIX: SpacingMatrix = [
  [INSERT_SPACE_BETWEEN, 'Radio', 'Divider', TWO],
  [INSERT_SPACE_BETWEEN, 'Divider', 'Radio', TWO],
  [INSERT_SPACE_BETWEEN, 'Radio', 'Radio', THREE],
]

/**
 * RadioList Component
 * Groups Radio components (and Dividers) under an optional label.
 * @param children {ReactElement<RadioProps | DividerProps> | ReactElement<RadioProps | DividerProps>[]} Radios (and dividers) of the list; a required marker is added to the label when a child is required
 * @param label {string} Group label shown above the radios
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Alignable | AlignableValues | Align | AlignValues} Aligns the radios (CENTER|START|END, or the deprecated ALIGNED_ values)
 * @param verticalDesktop {boolean} Displays the radios vertically on desktop
 * @param horizontalMobile {boolean} Displays the radios horizontally on mobile
 * @param accessibilityLabelledBy {string} Id of the element labelling the group, set as `aria-labelledby`
 * @param id {string} Id set on the radio group element
 * @param className {string} Additional CSS classes applied on the radio group element
 * @param testId {string} Test id set as `data-testid` on the radio group element
 */
const RadioList = forwardRef<RadioListNativeRef, RadioListProps>(({ children, label }, ref): JSX.Element => {
  const styles = memoStyles({
      label: {
        marginBottom: 8,
      },
    })

  return (
    <AutoLayoutWrapper {...{ autolayout: SPACING_MATRIX }}>
      {label && (
        <Text style={styles.label}>{label} {isRequiredChild(children) && <Text typo={TypographyColor.TEXT_ERROR}>*</Text>}</Text>
      )}
      {children}
    </AutoLayoutWrapper>
  )
})

RadioList.displayName = ComponentName.RadioList

export default RadioList
