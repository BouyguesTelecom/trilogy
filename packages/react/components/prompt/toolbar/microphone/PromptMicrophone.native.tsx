import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { TrilogyColor } from '@/objects/facets/Color'
import { useContext, forwardRef } from 'react'
import {  } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { PromptContext } from '@/components/prompt/context'
import PromptButton from '@/components/prompt/toolbar/tools/button/PromptButton.native'
import { PromptMicrophoneNativeRef, PromptMicrophoneProps } from '@/components/prompt/toolbar/microphone/PromptMicrophoneProps'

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
const PromptMicrophone = forwardRef<PromptMicrophoneNativeRef, PromptMicrophoneProps>(
  ({ isListening, onClick, disabled = false, readOnly, ...others }, ref) => {
    const { isTyping, setIsSpeech, isDisabled } = useContext(PromptContext)
    const isDisable = isDisabled || disabled

    const styles = memoStyles({
      icon: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: 36,
      },
    })

    const handleClick = () => {
      onClick?.()
      setIsSpeech(true)
    }

    if (isTyping) return null

    return (
      <PromptButton
        disabled={disabled}
        readOnly={readOnly}
        ref={ref}
        onClick={handleClick}
        active={isListening}
        rounded
        {...others}
      >
        <Icon
          size={IconSize.SMALLER}
          color={isDisable ? TrilogyColor.DISABLED : isListening ? TrilogyColor.BACKGROUND : TrilogyColor.MAIN}
          name={IconName.MICRO}
          {...{
            style: [styles.icon],
          }}
        />
      </PromptButton>
    )
  },
)

PromptMicrophone.displayName = ComponentName.PromptMicrophone
export default PromptMicrophone
