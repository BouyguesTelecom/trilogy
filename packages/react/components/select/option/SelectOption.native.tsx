import { Column, Columns } from '@/components/columns'
import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { Text } from '@/components/text'
import { Alignable } from '@/objects/facets/Alignable'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { TrilogyColor, getColorStyle } from '@/objects/facets/Color'
import { forwardRef, useMemo } from 'react'
import { TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { SelectOptionNativeRef, SelectOptionProps } from '@/components/select/option/SelectOptionProps'

/**
 * SelectOption Component
 * Option of a Select, identified by its value.
 * @param children {string} Option text, takes precedence over `label`
 * @param label {string} Option text when `children` is not set; on Web also `aria-label` of the native `<option>`
 * @param value {string | number} Value of the option, read by the parent Select. Default on Web: empty string
 * @param disabled {boolean} Disables the option
 * @param iconName {IconName | IconNameValues} Icon displayed in the option; on Web only with the custom or multiple dropdown
 * @param onClick {ClickEvent} Called when the option is clicked; on Web only called by the native `<option>`, not by the custom or multiple dropdown
 * @param id {string} Id of the option, sent as `selectId` in the Select event
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes, applied only with the custom or multiple dropdown
 * @param testId {string} Test id set as `data-testid` on the option
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the option
 */
const SelectOption = forwardRef<SelectOptionNativeRef, SelectOptionProps>(({ disabled, children, onClick, label, iconName, ...others }, ref): JSX.Element => {
  const { checked } = others as { checked: string }

  const styles = memoStyles({
        container: {
          backgroundColor: getColorStyle(disabled ? TrilogyColor.DISABLED_FADE : 'transparent'),
          width: '100%',
          paddingVertical: checked && !iconName ? 8.5 : 10,
        },
      })

  const textColor = useMemo(() => {
    switch (true) {
      case disabled === true:
        return TrilogyColor.DISABLED
      default:
        return TrilogyColor.MAIN
    }
  }, [disabled])

  const iconColor = useMemo(() => {
    switch (true) {
      case disabled === true:
        return TrilogyColor.DISABLED
      default:
        return TrilogyColor.MAIN
    }
  }, [disabled])

  const columnLabelSize = useMemo(() => {
    return iconName ? (checked && 10) || 11 : (checked && 11) || 12
  }, [iconName, checked])

  return (
    <TouchableOpacity ref={ref} style={[styles.container]} {...others} onPress={onClick}>
      <Columns verticalAlign={Alignable.ALIGNED_CENTER}>
        {iconName && (
          <Column size={1}>
            <Icon size={IconSize.SMALL} name={iconName} color={iconColor} />
          </Column>
        )}
        <Column size={columnLabelSize}>
          <Text
            typo={[checked && TypographyBold.TEXT_WEIGHT_SEMIBOLD]}
            {...{ style: { paddingLeft: 8, color: getColorStyle(textColor) } }}
          >
            {children || label}
          </Text>
        </Column>
        {checked && (
          <Column size={1}>
            <Icon size={IconSize.SMALL} name='tri-check' color={iconColor} />
          </Column>
        )}
      </Columns>
    </TouchableOpacity>
  )
})

SelectOption.displayName = ComponentName.SelectOption

export default SelectOption
