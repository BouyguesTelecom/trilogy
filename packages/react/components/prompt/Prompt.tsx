import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useContext, FormEvent, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { PromptProps, PromptRef } from '@/components/prompt/PromptProps'
import { PromptContext, PromptProvider } from '@/components/prompt/context'

const PromptElm = forwardRef<PromptRef, PromptProps>(({ className, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()
  const { isReadonly, isDisabled } = useContext(PromptContext)
  const classes = hashClass(styled, clsx('prompt', className))

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }

  return (
    <form
      data-testid={testId}
      aria-disabled={isDisabled}
      aria-readonly={isReadonly}
      ref={ref}
      className={classes}
      onSubmit={handleSubmit}
      {...others}
    />
  )
})

/**
 * Prompt Component
 * Form wrapper for chat-like or AI prompt interfaces, sharing its disabled and read-only state with its sub-components.
 * @param children {ReactNode} Prompt content (PromptFiles, PromptTextarea, PromptToolbar)
 * @param disabled {boolean} Disables the prompt and its sub-components. Default: false.
 * @param readOnly {boolean} Makes the prompt and its sub-components read-only. Default: false.
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label set on the root view
 */
const Prompt = forwardRef<PromptRef, PromptProps>(
  ({ readOnly = false, disabled = false, className, ...others }, ref) => {
    return (
      <PromptProvider isReadonly={readOnly} isDisabled={disabled}>
        <PromptElm ref={ref} className={className} {...others} />
      </PromptProvider>
    )
  },
)

Prompt.displayName = ComponentName.Prompt
export default Prompt
