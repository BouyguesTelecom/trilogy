import { ComponentName } from '@/components/enumsComponentsName'
import SelectOption from '@/components/select/option/SelectOption.native'
import { SelectOptionProps } from '@/components/select/option/SelectOptionProps'
import { forwardRef } from 'react'
import { PromptSelectOptionNativeRef } from '@/components/prompt/toolbar/tools/select/options/PromptSelectOptionProps'

/**
 * PromptSelectOption Component
 * Option of a PromptSelect, identified by its value.
 * @param children {string} Option text, takes precedence over `label`
 * @param label {string} Option text when `children` is not set; on Web also `aria-label` of the native `<option>`
 * @param value {string | number} Value of the option, read by the parent PromptSelect. Default on Web: empty string
 * @param disabled {boolean} Disables the option
 * @param iconName {IconName | IconNameValues} Icon displayed in the option; on Web only with the custom or multiple dropdown
 * @param onClick {(e?: OnClickEvent) => void} Called when the option is clicked; on Web only called by the native `<option>`, not by the custom or multiple dropdown; on Native called without event (`e` is `undefined`)
 * @param id {string} Id of the option, sent as `selectId` in the PromptSelect event
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes, applied only with the custom or multiple dropdown
 * @param testId {string} Test id set as `data-testid` on the option
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the option
 */
const PromptSelectOption = forwardRef<PromptSelectOptionNativeRef, SelectOptionProps>(({ ...others }, ref) => {
  return <SelectOption ref={ref} {...others} />
})

PromptSelectOption.displayName = ComponentName.PromptSelectOption
export default PromptSelectOption
