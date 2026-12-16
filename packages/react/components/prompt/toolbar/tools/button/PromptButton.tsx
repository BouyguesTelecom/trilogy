import { Button, ButtonVariant } from '@/components/button'
import { ComponentName } from '@/components/enumsComponentsName'
import { PromptContext } from '@/components/prompt/context'
import { OnClickEvent } from '@/events/OnClickEvent'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { useContext, forwardRef } from 'react'
import { PromptButtonProps, PromptButtonRef } from '@/components/prompt/toolbar/tools/button/PromptButtonProps'

/**
 * PromptButton Component
 * Button of a prompt toolbar, used for custom tools and actions.
 * @param children {ReactNode} Button content
 * @param rounded {boolean} Makes the button round (Web: `is-rounded` class; Native: 36 radius)
 * @param disabled {boolean} Disables the button, also disabled when the prompt is disabled
 * @param readOnly {boolean} Prevents `onClick` from being called, also read-only when the prompt is read-only
 * @param onClick {(e?: OnClickEvent) => void} Called when the button is clicked, not when it is disabled or read-only. Web: receives the click event; Native: called without event (`e` is `undefined`).
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param iconName {IconName | IconNameValues} Icon displayed before the content
 * @param variant {ButtonVariant} Visual variant (CONVERSION|PRIMARY|SECONDARY|GHOST). Default: GHOST.
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param active {boolean} Highlights the button with the main color
 */
const PromptButton = forwardRef<PromptButtonRef, PromptButtonProps>(
  ({ className, variant, rounded, disabled, readOnly, onClick, ...others }, ref) => {
    const { isDisabled, isReadonly } = useContext(PromptContext)

    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly
    const classes = clsx('prompt-toolbar-tool', rounded && is('rounded'), isDisable && is('disabled'), className)

    const handleClick = (e: OnClickEvent) => {
      if (!isDisable && !isReadOnly && onClick) {
        onClick(e)
      }
    }

    return (
      <Button
        disabled={isDisable}
        ref={ref}
        variant={variant ?? ButtonVariant.GHOST}
        className={classes}
        onClick={handleClick}
        {...others}
      />
    )
  },
)

PromptButton.displayName = ComponentName.PromptButton
export default PromptButton
