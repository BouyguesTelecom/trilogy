import { Text, TextMarkup } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { is } from '@/services/classify'
import translation from '@trilogy-ds/locales/lib/otp'
import clsx from 'clsx'
import { useEffect, useRef, useState, ChangeEvent, FocusEvent as ReactFocusEvent, KeyboardEvent as ReactKeyboardEvent, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { OtpProps, OtpRef } from '@/components/otp/OtpProps'

type NumberOrNull = number | null

const stringToCode = (str: string | undefined, codeSize: number): Array<NumberOrNull> => {
  if (!str) return new Array(codeSize).fill(null)
  return str.split('').map((char) => (char === '' ? null : Number(char)))
}

const codeToString = (code: NumberOrNull[]): string => {
  return code.map((char) => (char === null ? '_' : char)).join('')
}

const isCompleted = (myCode: NumberOrNull[]) => {
  return myCode.every((code) => code !== null)
}

const focusToNextInput = (target: HTMLInputElement, value?: string) => {
  const nextElementSibling = target.nextElementSibling as HTMLInputElement | null

  if (nextElementSibling) {
    if (value) nextElementSibling.value = value

    if (target.value.length) nextElementSibling.focus()
  } else {
    target.focus()
  }
}
const focusToPrevInput = (target: HTMLElement) => {
  const previousElementSibling = target.previousElementSibling as HTMLInputElement | null
  if (previousElementSibling) {
    previousElementSibling.focus()
  } else {
    target.focus()
  }
}

const updateCodeInput = (value: string, index: number, code: NumberOrNull[]): NumberOrNull[] => {
  const numberValue = Number(value)
  if (isNaN(numberValue) || value.length < 1) {
    return code
  }
  const newCodeInput = code.map((code, idx) => {
    return idx === index ? Number(value.slice(0, 1)) : code
  })
  return updateCodeInput(value.slice(1), index + 1, newCodeInput)
}

const inputOnKeyUp = (e: ReactKeyboardEvent<HTMLInputElement>) => {
  const { key } = e
  const target = e.target as HTMLInputElement

  if (key === 'ArrowRight' || key === 'ArrowDown') {
    return focusToNextInput(target)
  }
  if (key === 'ArrowLeft' || key === 'ArrowUp') {
    return focusToPrevInput(target)
  }
  if (key === 'Backspace') {
    return target.value === '' && focusToPrevInput(target)
  }
  if (key >= '0' && key <= '9') {
    focusToNextInput(target)
  }
}

const formatTranslation = (translation: string, x: string, y: string) => {
  return translation.replace(/:x/g, x).replace(/:y/g, y)
}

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
const Otp = forwardRef<OtpRef, OtpProps>(
  (
    {
      className,
      id,
      value,
      length = 6,
      disabled,
      error,
      onCompleted,
      onChange,
      onFocus,
      label,
      help,
      autoFocus,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const [codeInput, setCodeInput] = useState<NumberOrNull[]>(
      stringToCode(value, length) || new Array(length).fill(null),
    )
    const hasChanged = useRef(false)
    const { styled } = useTrilogyContext()

    const classes = hashClass(styled, clsx('otp-list', error && is('error'), className))

    useEffect(() => {
      if (!disabled) {
        isCompleted(codeInput) && onCompleted?.(codeToString(codeInput))
      }
    }, [length, codeInput, onCompleted, disabled])

    useEffect(() => {
      hasChanged.current = codeInput.find((code) => code !== null) !== undefined
      if (hasChanged.current) {
        onChange?.(codeToString(codeInput))
      }
    }, [codeInput])

    const inputOnChange = (e: ChangeEvent<HTMLInputElement>, idx: number) => {
      const { target } = e
      const targetValue = target.value.trim()

      if (targetValue.length > 0) {
        setCodeInput(updateCodeInput(targetValue, idx, codeInput))
      } else {
        setCodeInput(
          codeInput.map((code, index) => {
            return index === idx ? null : code
          }),
        )
      }
    }

    const inputOnFocus = (e: ReactFocusEvent<HTMLInputElement>) => {
      const { target } = e
      target.setSelectionRange(0, target.value.length)
    }

    return (
      <>
        {label && (
          <Text
            markup={TextMarkup.P}
            typo={
              (disabled && TypographyColor.TEXT_NEUTRAL) ||
              (error && TypographyColor.TEXT_ERROR) ||
              TypographyColor.TEXT_MAIN
            }
          >
            {label}
          </Text>
        )}
        <div
          data-testid={testId}
          ref={ref}
          id={id}
          className={classes}
          onClick={() => {
            if (!disabled) {
              onFocus?.(true)
            }
          }}
        >
          {codeInput.map((digit, idx) => (
            <input
              data-testid={testId ? `${testId}-item`: undefined}
              aria-disabled={disabled}
              key={idx}
              type={'tel'} // To display the numeric keypad and avoid showing the plus/minus arrows.
              inputMode='numeric'
              autoComplete='one-time-code'
              autoFocus={idx === 0 && autoFocus}
              pattern='\d{1}'
              maxLength={length}
              className={hashClass(styled, clsx('otp'))}
              value={`${digit ?? ''}`}
              onKeyUp={inputOnKeyUp}
              onFocus={inputOnFocus}
              onChange={(e) => inputOnChange(e, idx)}
              disabled={disabled}
              title={formatTranslation(translation.inputTitle, String(idx + 1), String(length))}
              {...others}
            />
          ))}
        </div>
        {help && (
          <Text
            className={hashClass(styled, clsx('help'))}
            markup={TextMarkup.P}
            typo={(error && TypographyColor.TEXT_ERROR) || TypographyColor.TEXT_MAIN}
          >
            {help}
          </Text>
        )}
      </>
    )
  },
)

Otp.displayName = ComponentName.Otp
export default Otp
