import { ComponentName } from '@/components/enumsComponentsName'
import { SpacerSize } from '@/components/spacer'
import Textarea from '@/components/textarea/Textarea.native'
import { TextareaChangeEvent } from '@/components/textarea/TextareaProps'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useContext, useEffect, useImperativeHandle, forwardRef } from 'react'
import { StyleSheet, TextInput } from 'react-native'
import { PromptContext } from '@/components/prompt/context'
import { PromptTextareaNativeRef, PromptTextareaProps } from '@/components/prompt/textarea/PromptTextareaProps'

/**
 * PromptTextarea Component
 * Text input of a prompt, bound to the prompt state. Web: grows with its content.
 * @param value {string} Current value of the textarea
 * @param onChange {(e: TextareaChangeEvent) => void} Called with `{ textareaName, textareaValue }` when the text changes
 * @param placeholder {string} Placeholder text
 * @param disabled {boolean} Disables the textarea, also disabled when the prompt is disabled
 * @param readOnly {boolean} Makes the textarea read-only, also read-only when the prompt is read-only
 * @param children {ReactNode} No effect: the textarea does not render children
 * @param id {string} Custom id attribute (Web: on the wrapper element; Native: on the text input)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid` on the `<textarea>`
 * @param className {string} Additional CSS classes, applied on the wrapper element
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label set on the text input
 */
const PromptTextarea = forwardRef<PromptTextareaNativeRef, PromptTextareaProps>(
  ({ value, onChange, disabled, readOnly, ...others }, ref) => {
    const {
      setText,
      setIsFocused,
      isSend,
      setIsSend,
      setIsTyping,
      isSpeech,
      setIsSpeech,
      isDisabled,
      isReadonly,
      textareaRef,
    } = useContext(PromptContext)
    const color = getColorStyle(TrilogyColor.MAIN)

    useImperativeHandle(ref, () => textareaRef.current as TextInput)

    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly

    const style = StyleSheet.create({
      textarea: {
        maxHeight: 100,
        paddingHorizontal: SpacerSize.FOUR,
        paddingTop: SpacerSize.FOUR,
        color: color,
      },
    })

    const handleChange = (e: TextareaChangeEvent) => {
      onChange?.(e)
      if (!isSpeech && e.textareaValue.trim().length > 0) {
        setIsTyping(true)
        setIsSpeech(false)
      }
    }

    useEffect(() => {
      setText(value ?? '')
      if (!value) setIsTyping(false)
    }, [value, setIsTyping, setText])

    useEffect(() => {
      if (isSend) {
        textareaRef.current?.blur()
        setIsSend(false)
      }
    }, [isSend, setIsSend])

    return (
      <Textarea
        autoCapitalize='sentences'
        autoCorrect={true}
        value={value}
        ref={textareaRef}
        onChange={handleChange}
        {...{
          ...others,
          style: style.textarea,
          onFocus: () => setIsFocused(true),
          onBlur: () => setIsFocused(false),
          disabled: isDisable,
          readOnly: isReadOnly,
        }}
      />
    )
  },
)

PromptTextarea.displayName = ComponentName.PromptTextarea
export default PromptTextarea
