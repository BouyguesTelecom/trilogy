import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { IconName } from '@/components/icon/IconNameEnum'
import { Text } from '@/components/text'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useEffect, useState, forwardRef, useId } from 'react'
import { TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { CheckboxNativeRef, CheckboxProps } from '@/components/checkbox/CheckboxProps'

/**
 * Checkbox Component
 * Checkbox input with a label, for selecting one or more options.
 * @param label {string} Label of the checkbox (incompatible with children).
 * @param checked {boolean} Checked state. Default: false.
 * @param disabled {boolean} Disables the checkbox.
 * @param readonly {boolean} Prevents the user from changing the checked state.
 * @param name {string} Name of the checkbox, sent as `checkboxName` to onChange. Web also sets it as the input name. Native default: empty string.
 * @param onChange {(event: { checkboxValue: string; checkboxName: string; checkboxChecked: boolean; checkboxId: string }) => void} Called when the checked state changes. Web: `checkboxValue` is the input value and the state is not toggled internally when onChange is set. Native: `checkboxValue` is always an empty string and the state is always toggled internally.
 * @param id {string} Id of the checkbox, sent as `checkboxId` to onChange. Default: auto-generated. Web: also set on the input. Native: also the default `testID`.
 * @param testId {string} Test id: `data-testid` on the input on Web, `testID` on the checkbox box on Native (default: `id`).
 * @param accessibilityLabel {string} Has no effect: it is not forwarded to the rendered element on either platform.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Label content (incompatible with label).
 * @param value {string} Value of the checkbox input, sent as `checkboxValue` to onChange.
 * @param required {boolean} Marks the input as required.
 * @param className {string} Additional CSS classes.
 */
const Checkbox = forwardRef<CheckboxNativeRef, CheckboxProps>(
  ({ id = useId(), checked, name, onChange, disabled, readonly, label, testId }, ref): JSX.Element => {
    const [_checked, setChecked] = useState(checked || false)

    useEffect(() => {
      setChecked(checked || false)
    }, [checked])

    const styles = memoStyles({
      container: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
      },
      checkBox: {
        alignItems: 'center',
        justifyContent: 'flex-start',
        borderColor: getColorStyle(
          disabled ? TrilogyColor.DISABLED : _checked ? TrilogyColor.MAIN : TrilogyColor.STROKE,
        ),
        borderWidth: 0.6,
        width: 19,
        height: 19,
        borderRadius: 4,
        marginRight: 10,
        marginLeft: 0,
        backgroundColor: getColorStyle(
          disabled ? TrilogyColor.DISABLED_FADE : _checked ? TrilogyColor.MAIN : 'transparent',
        ),
      },
      label: {
        marginTop: 2,
        color: getColorStyle(disabled ? TrilogyColor.DISABLED : TrilogyColor.MAIN),
      },
    })

    const handleClick = () => {
      if (!readonly) {
        setChecked(!_checked)
        if (onChange) {
          onChange({
            checkboxId: id,
            checkboxValue: '',
            checkboxName: name || '',
            checkboxChecked: !_checked,
          })
        }
      }
    }

    return (
      <TouchableOpacity ref={ref} disabled={disabled} style={styles.container} onPress={() => handleClick()}>
        <TouchableOpacity
          style={styles.checkBox}
          disabled={disabled}
          testID={testId || id}
          onPressIn={() => handleClick()}
        >
          {_checked && <Icon size={IconSize.SMALLER} color={TrilogyColor.BACKGROUND} name={IconName.CHECK} />}
        </TouchableOpacity>
        {label && typeof label.valueOf() === 'string' ? <Text style={styles.label}>{String(label)}</Text> : label}
      </TouchableOpacity>
    )
  },
)

Checkbox.displayName = ComponentName.Checkbox

export default Checkbox
