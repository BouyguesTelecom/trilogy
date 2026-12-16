import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { View } from 'react-native'
import type { ButtonListNativeRef, ButtonListProps } from '@/components/button/list/ButtonListProps'

/**
 * ButtonList Component
 * Groups Button (and Divider) components.
 * @param children {ButtonListChildrenTypes | ButtonListChildrenTypes[]} Buttons or dividers of the list
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param direction {ButtonListDirectionEnum | ButtonListDirectionEnumValues} Layout direction (row|column). `column` stacks the buttons vertically
 * @param align {AlignableProps['align']} Horizontal justification of the buttons (START|CENTER|END, or the deprecated ALIGNED_START|ALIGNED_CENTER|ALIGNED_END). Any other value justifies to the start
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ButtonList = forwardRef<ButtonListNativeRef, ButtonListProps>(({ children, testId }, ref): JSX.Element => {
  return <View ref={ref} testID={testId} {...{ children }} />
})

ButtonList.displayName = ComponentName.ButtonList

export default ButtonList
