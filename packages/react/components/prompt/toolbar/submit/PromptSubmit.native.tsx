import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useCallback, useContext, useEffect, useMemo, useState, forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { PromptContext } from '@/components/prompt/context'
import PromptButton from '@/components/prompt/toolbar/tools/button/PromptButton.native'
import { PromptSubmitNativeRef, PromptSubmitProps, PromptSubmitStatus } from '@/components/prompt/toolbar/submit/PromptSubmitProps'
import { Theme } from '@/constants/theme'

/**
 * PromptSubmit Component
 * Submit button of a prompt toolbar, turned into a stop button while a response is streaming.
 * @param status {PromptSubmitStatus} Streaming state (STREAMING_ON|STREAMING_OFF). With STREAMING_ON a stop icon is shown and a click calls `onCancelSubmit`, which then switches back to STREAMING_OFF until `status` changes. Default: STREAMING_OFF.
 * @param disabled {boolean} Disables the button, also disabled when the prompt is disabled
 * @param readOnly {boolean} Prevents `onSubmit` and `onCancelSubmit` from being called, also read-only when the prompt is read-only
 * @param onSubmit {(e?: OnClickEvent) => void} Called when the button is clicked while not streaming, not when it is disabled or read-only. Always called without event (`e` is `undefined`).
 * @param onCancelSubmit {(e?: OnClickEvent) => void} Called when the button is clicked while streaming, not when it is disabled or read-only. Always called without event (`e` is `undefined`).
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 */
const PromptSubmit = forwardRef<PromptSubmitNativeRef, PromptSubmitProps>(
  ({ status = PromptSubmitStatus.STREAMING_OFF, onSubmit, onCancelSubmit, disabled, readOnly, ...others }, ref) => {
    const [statusSubmit, setStatusSubmit] = useState(status)
    const { text, files, setIsSend, setIsTyping, isDisabled } = useContext(PromptContext)
    const backgroundStopElm = getColorStyle(TrilogyColor.BACKGROUND)
    const isDisable = isDisabled || disabled

    const onClick = useCallback(() => {
      setIsTyping(false)
      if (statusSubmit === PromptSubmitStatus.STREAMING_ON) {
        setStatusSubmit(PromptSubmitStatus.STREAMING_OFF)
        onCancelSubmit?.()
      } else {
        onSubmit && onSubmit()
        setIsSend(true)
      }
    }, [statusSubmit, onSubmit, setIsTyping])

    const isActive = useMemo(
      () => statusSubmit === PromptSubmitStatus.STREAMING_ON || !!text.trim().length || !!files,
      [statusSubmit, text, files],
    )

    const styles = memoStyles({
      icon: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: 36,
      },
    })

    useEffect(() => {
      setStatusSubmit(status)
    }, [status])

    return (
      <PromptButton
        onClick={onClick}
        disabled={disabled}
        readOnly={readOnly}
        active={isActive}
        ref={ref}
        {...{ isSubmit: true, isActive }}
        {...others}
      >
        {statusSubmit === PromptSubmitStatus.STREAMING_ON ? (
          <View style={{ height: 20, width: 20, borderRadius: Theme.radius.xs, backgroundColor: backgroundStopElm }} />
        ) : (
          <Icon
            size={IconSize.SMALLER}
            color={TrilogyColor[isDisable ? 'DISABLED_FADE' : !isActive ? 'DISABLED' : 'BACKGROUND']}
            name={IconName.ARROW_HIGH}
            {...{
              style: styles.icon,
            }}
          />
        )}
      </PromptButton>
    )
  },
)

PromptSubmit.displayName = ComponentName.PromptSubmit
export default PromptSubmit
