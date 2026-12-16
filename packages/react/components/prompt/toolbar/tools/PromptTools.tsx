import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { PromptToolsProps, PromptToolsRef } from '@/components/prompt/toolbar/tools/PromptToolsProps'

/**
 * PromptTools Component
 * Container for the tools (buttons, selects, file input) of a prompt toolbar.
 * @param children {ReactNode} Tool components (PromptButton, PromptSelect, PromptInputFile)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label set on the container
 */
const PromptTools = forwardRef<PromptToolsRef, PromptToolsProps>(({ className, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()

  const classes = hashClass(styled, clsx('prompt-toolbar-tools', className))
  return <div ref={ref} className={classes} data-testid={testId} {...others} />
})

PromptTools.displayName = ComponentName.PromptTools
export default PromptTools
