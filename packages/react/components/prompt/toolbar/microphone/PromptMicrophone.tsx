import { Button, ButtonVariant } from '@/components/button'
import { ComponentName } from '@/components/enumsComponentsName'
import { IconName } from '@/components/icon'
import { OnClickEvent } from '@/events/OnClickEvent'
import clsx from 'clsx'
import { useContext, forwardRef } from 'react'
import { PromptContext } from '@/components/prompt/context'
import { PromptMicrophoneProps, PromptMicrophoneRef } from '@/components/prompt/toolbar/microphone/PromptMicrophoneProps'

/**
 * PromptMicrophone Component
 * Voice recording button of a prompt toolbar, hidden while the user is typing.
 * @param onClick {(e?: OnClickEvent) => void} Called when the button is clicked, not when it is disabled or read-only. Web: receives the click event; Native: called without event (`e` is `undefined`).
 * @param disabled {boolean} Disables the button, also disabled when the prompt is disabled. Default: false.
 * @param readOnly {boolean} Prevents `onClick` from being called, also read-only when the prompt is read-only
 * @param isListening {boolean} Marks the microphone as recording (Web: primary variant instead of ghost; Native: highlighted button)
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 */
const PromptMicrophone = forwardRef<PromptMicrophoneRef, PromptMicrophoneProps>(
  ({ className, onClick, disabled = false, isListening, readOnly, ...others }, ref) => {
    const { isTyping, isDisabled, isReadonly } = useContext(PromptContext)
    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly

    const handleClick = (e: OnClickEvent) => {
      if (!isDisable && !isReadOnly && onClick) {
        onClick(e)
      }
    }

    const classes = clsx('prompt-toolbar-tool prompt-toolbar-microphone icon_only', className)
    if (isTyping) return null

    return (
      <Button
        ref={ref}
        iconName={IconName.MICRO}
        className={classes}
        variant={isListening ? ButtonVariant.PRIMARY : ButtonVariant.GHOST}
        onClick={handleClick}
        disabled={isDisable}
        {...{ ...others }}
      />
    )
  },
)

PromptMicrophone.displayName = ComponentName.PromptMicrophone
export default PromptMicrophone
