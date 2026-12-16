import { AutoLayoutWrapper } from '@/components/autolayout'
import { SpacingMatrix, SpacingMatrixMode } from '@/components/autolayout/SpacingMatrix'
import { ComponentName } from '@/components/enumsComponentsName'
import { SpacerSize } from '@/components/spacer'
import { Text } from '@/components/text'
import { forwardRef } from 'react'
import type { CheckboxListNativeRef, CheckboxListProps } from '@/components/checkbox/list/CheckboxListProps'
import {  } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { isRequiredChild } from '@/helpers/require'
import { TypographyColor } from '@/objects/Typography/TypographyColor'

const { THREE, TWO } = SpacerSize
const { INSERT_SPACE_BETWEEN } = SpacingMatrixMode

const SPACING_MATRIX: SpacingMatrix = [
  [INSERT_SPACE_BETWEEN, 'Checkbox', 'Divider', TWO],
  [INSERT_SPACE_BETWEEN, 'Divider', 'Checkbox', TWO],
  [INSERT_SPACE_BETWEEN, 'Checkbox', 'Checkbox', THREE],
]

/**
 * CheckboxList Component
 * Group of Checkbox and Divider elements with an optional group label.
 * @param children {ReactElement<CheckboxProps | DividerProps> | ReactElement<CheckboxProps | DividerProps>[]} Checkbox and Divider elements of the group.
 * @param label {string} Label of the group; a red `*` is added when a child checkbox is required.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the checkboxes (START|CENTER|END).
 * @param verticalDesktop {boolean} Stacks the checkboxes vertically on desktop.
 * @param horizontalMobile {boolean} Lays the checkboxes out horizontally on mobile.
 * @param accessibilityLabelledBy {string} Id of the element that labels the group (`aria-labelledby`).
 * @param id {string} Custom id attribute.
 * @param testId {string} Test id applied as `data-testid`.
 * @param className {string} Additional CSS classes.
 */
const CheckboxList = forwardRef<CheckboxListNativeRef, CheckboxListProps>(({ children, label }, ref): JSX.Element => {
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

CheckboxList.displayName = ComponentName.CheckboxList

export default CheckboxList
