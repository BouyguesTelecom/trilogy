import { Button, ButtonVariant } from '@/components/button'
import { ComponentName } from '@/components/enumsComponentsName'
import { IconName } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useCallback, useContext, useEffect, useMemo, useState, MouseEvent as ReactMouseEvent, forwardRef } from 'react'
import { PromptContext } from '@/components/prompt/context'
import { PromptSubmitProps, PromptSubmitRef, PromptSubmitStatus } from '@/components/prompt/toolbar/submit/PromptSubmitProps'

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
const PromptSubmit = forwardRef<PromptSubmitRef, PromptSubmitProps>(
  (
    { className, status = PromptSubmitStatus.STREAMING_OFF, onSubmit, onCancelSubmit, disabled, readOnly, ...others },
    ref,
  ) => {
    const [statusSubmit, setStatusSubmit] = useState(status)
    const { styled } = useTrilogyContext()
    const { text, files, isDisabled, isReadonly } = useContext(PromptContext)

    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly
    const classesStop = hashClass(styled, clsx('prompt-stop_streaming'))

    const onClick = useCallback(() => {
      if (isDisable || isReadOnly) return
      switch (statusSubmit) {
        case PromptSubmitStatus.STREAMING_ON:
          setStatusSubmit(PromptSubmitStatus.STREAMING_OFF)
          onCancelSubmit?.()
          break
        default:
          onSubmit?.()
      }
    }, [statusSubmit, onSubmit])

    const isActive = useMemo(
      () => statusSubmit === PromptSubmitStatus.STREAMING_ON || !!text.trim().length || !!files,
      [statusSubmit, text, files],
    )

    const classesBtn = clsx(
      'prompt-toolbar-tool icon_only prompt-toolbar-tool-submit',
      isActive ? 'active' : 'inactive',
      status === PromptSubmitStatus.STREAMING_ON && 'streaming',
      className,
    )

    const onMouseDown = (e: ReactMouseEvent) => {
      e.preventDefault()
    }

    useEffect(() => {
      setStatusSubmit(status)
    }, [status])

    return (
      <Button
        disabled={isDisable}
        ref={ref}
        iconName={statusSubmit === PromptSubmitStatus.STREAMING_OFF ? IconName.ARROW_UP : undefined}
        variant={ButtonVariant.PRIMARY}
        className={classesBtn}
        type='submit'
        onClick={onClick}
        {...{ ...others, onMouseDown }}
      >
        {statusSubmit === PromptSubmitStatus.STREAMING_ON && <div className={classesStop} />}
      </Button>
    )
  },
)

PromptSubmit.displayName = ComponentName.PromptSubmit
export default PromptSubmit
