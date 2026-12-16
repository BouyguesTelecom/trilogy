import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconColor, IconName, IconSize } from '@/components/icon'
import { Text, TextLevels } from '@/components/text'
import { Title, TitleLevels } from '@/components/title'
import { TypographyAlign } from '@/objects/Typography/TypographyAlign'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useEffect, useRef, useState, forwardRef } from 'react'
import { Pressable, SafeAreaView, StyleSheet, TextInput, View } from 'react-native'
import { OtpNativeRef, OtpProps } from '@/components/otp/OtpProps'
import { Theme } from '@/constants/theme'

/**
 * Otp Component
 * One-time code input made of one box per digit.
 * @param label {string} Label displayed above the code
 * @param value {string} Initial code. Native: also re-synchronized when it changes.
 * @param length {number} Number of digits. Default: 6.
 * @param error {boolean} Displays the error state (error style on Web, error colors and icon on Native)
 * @param disabled {boolean} Disables the input. `onCompleted` is not called while disabled.
 * @param onCompleted {(code?: string) => void} Called with the complete code once every digit is filled
 * @param onChange {(code?: string) => void} Called with the current code on change. Web: unfilled digits are `_` and the call happens only once a digit is filled. Native: only digits are accepted.
 * @param onFocus {(focused: boolean) => void} Called with the focus state. Web: called with `true` when the code area is clicked (not disabled), never with `false`. Native: called with `true` on focus and `false` on blur.
 * @param testId {string} Test id. Web: `data-testid` on the code area, `<testId>-item` on each digit input. Native: `testID` on the root view.
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param help {string} Help or error message displayed below the code
 * @param autoFocus {boolean} Focuses the first digit on mount
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param activated {boolean} Highlights the border of the remaining empty digit boxes with the main color
 */
const Otp = forwardRef<OtpNativeRef, OtpProps>(
  (
    { value, length = 6, disabled, error, onCompleted, onFocus, activated, onChange, label, testId, ...others },
    ref,
  ): JSX.Element => {
    const [codeInput, setCodeInput] = useState<string>(value || '')

    const [codeDigitsArray] = useState([...Array(length).keys()])
    const [focused, setFocused] = useState(false)
    const color = getColorStyle(disabled ? TrilogyColor.DISABLED : error ? TrilogyColor.ERROR : TrilogyColor.MAIN)

    useEffect(() => {
      if (/^-?\d*\.?\d*$/.test(codeInput) && !disabled) {
        setCodeInput(value || '')
      }
    }, [value])

    useEffect(() => {
      if (!disabled && codeInput && codeInput.length >= length) {
        onCompleted?.(codeInput)
      }
    }, [value, length, codeInput])

    const refInput = useRef<TextInput>(null)

    const handleOnPress = () => {
      refInput?.current?.focus()
    }

    const style = StyleSheet.create({
      container: {
        flex: 1,
        alignItems: 'flex-start',
        justifyContent: 'center',
        alignSelf: 'center',
      },
      inputsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      },
      inputContainer: {
        borderColor: getColorStyle(
          disabled
            ? TrilogyColor.DISABLED
            : activated
            ? TrilogyColor.MAIN
            : error
            ? TrilogyColor.ERROR
            : TrilogyColor.STROKE,
        ),
        borderWidth: 1,
        borderRadius: Theme.radius.sm,
        marginHorizontal: 5,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        width: 28,
        height: 35,
      },
      inputSelectedContainer: {
        borderColor: color,
        borderWidth: 1,
        borderRadius: Theme.radius.sm,
        marginHorizontal: 5,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        width: 28,
        height: 35,
      },
      hiddenCodeInput: {
        position: 'absolute',
        height: 1,
        width: 1,
        opacity: 0,
      },
      icon: {
        marginHorizontal: 8,
        marginBottom: 8,
      },
      currentInput: {
        width: 15,
        height: 1,
        backgroundColor: getColorStyle(focused ? TrilogyColor.MAIN : 'transparent'),
      },
      text: {
        paddingLeft: 5,
        color: color,
      },
    })

    const toDigitInput = (_value: number, idx: number): JSX.Element => {
      const emptyInputChar = ' '
      const digit = codeInput[idx] || emptyInputChar
      if (idx <= codeInput.length) {
        return (
          <View key={idx} style={style.inputSelectedContainer}>
            <Text typo={TypographyAlign.TEXT_CENTERED} level={TextLevels.TWO}>
              {digit}
            </Text>
            {Boolean(idx === codeInput.length) && <View style={style.currentInput} />}
          </View>
        )
      }

      return (
        <View key={idx} style={style.inputContainer}>
          <Title level={TitleLevels.FOUR}>{digit}</Title>
        </View>
      )
    }

    return (
      <SafeAreaView ref={ref} style={style.container} testID={testId} {...others}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: label ? 8 : undefined }}>
          {Boolean(label) && (
            <View>
              <Text style={style.text} level={TextLevels.FOUR}>
                {label}
              </Text>
            </View>
          )}
          {error && <Icon name={IconName.EXCLAMATION_CIRCLE} color={IconColor.ERROR} size={IconSize.SMALLER} />}
        </View>
        <Pressable style={style.inputsContainer} onPress={handleOnPress}>
          {codeDigitsArray.map((_item: number, index: number) => (
            <View key={index}>{toDigitInput(index, index)}</View>
          ))}
        </Pressable>
        <TextInput
          ref={refInput}
          value={codeInput}
          onChangeText={(code) => {
            if (/^-?\d*\.?\d*$/.test(code) && !disabled) {
              if (onChange) {
                onChange(code)
              }
              setCodeInput(code)
            }
          }}
          keyboardType={'numeric'}
          returnKeyType={'send'}
          textContentType='oneTimeCode'
          maxLength={length}
          onFocus={() => {
            if (!disabled) {
              setFocused(true)
              onFocus?.(true)
            }
          }}
          onBlur={() => {
            setFocused(false)
            onFocus?.(false)
          }}
          editable={!disabled}
          style={style.hiddenCodeInput}
          testID='input-id'
        />
      </SafeAreaView>
    )
  },
)

Otp.displayName = ComponentName.Otp

export default Otp
