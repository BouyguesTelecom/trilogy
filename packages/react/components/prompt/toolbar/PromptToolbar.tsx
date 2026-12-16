import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { PromptToolbarProps, PromptToolbarRef } from '@/components/prompt/toolbar/PromptToolbarProps'

/**
 * PromptToolbar Component
 * Toolbar of a prompt, grouping its tools and actions. Native: pressing it focuses the textarea.
 * @param children {ReactNode} Toolbar content (PromptTools, PromptMicrophone, PromptSubmit)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label set on the toolbar
 */
const PromptToolbar = forwardRef<PromptToolbarRef, PromptToolbarProps>(({ className, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()

  const classes = hashClass(styled, clsx('prompt-toolbar', className))
  return <div ref={ref} className={classes} data-testid={testId} {...others} />
})

PromptToolbar.displayName = ComponentName.PromptToolbar
export default PromptToolbar
