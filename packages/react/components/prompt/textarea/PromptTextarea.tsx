import { ComponentName } from '@/components/enumsComponentsName'
import { Textarea } from '@/components/textarea'
import { TextareaChangeEvent } from '@/components/textarea/TextareaProps'
import clsx from 'clsx'
import { useContext, useEffect, FormEvent, forwardRef } from 'react'
import { PromptContext } from '@/components/prompt/context'
import { PromptTextareaProps, PromptTextareaRef } from '@/components/prompt/textarea/PromptTextareaProps'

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
const PromptTextarea = forwardRef<PromptTextareaRef, PromptTextareaProps>(
  ({ className, value, onChange, disabled, readOnly, ...others }, ref) => {
    const classes = clsx('prompt-textarea', className)
    const { setText, setIsTyping, isDisabled, isReadonly } = useContext(PromptContext)

    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly

    const handleTextareaChange = (e: FormEvent<HTMLTextAreaElement>) => {
      const textarea = e.target as HTMLTextAreaElement
      textarea.style.height = 'auto'
      textarea.style.height = `${textarea.scrollHeight}px`
    }

    const handleChange = (e: TextareaChangeEvent) => {
      onChange?.(e)
      setIsTyping(true)
    }

    useEffect(() => {
      setText(value ?? '')
      if (!value) setIsTyping(false)
    }, [value, setIsTyping, setText])

    return (
      <Textarea
        disabled={isDisable}
        value={value}
        ref={ref}
        className={classes}
        onChange={handleChange}
        {...{ onInput: handleTextareaChange, readOnly: isReadOnly, ...others }}
      />
    )
  },
)

PromptTextarea.displayName = ComponentName.PromptTextarea
export default PromptTextarea
