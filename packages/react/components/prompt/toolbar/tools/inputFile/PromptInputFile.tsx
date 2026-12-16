import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName } from '@/components/icon'
import { PromptContext } from '@/components/prompt/context'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { MouseEvent, useContext, forwardRef } from 'react'
import { PromptInputFileProps, PromptInputFileRef } from '@/components/prompt/toolbar/tools/inputFile/PromptInputFileProps'

/**
 * PromptInputFile Component
 * File picker button (paperclip icon) of a prompt toolbar.
 * @param disabled {boolean} Disables the button, also disabled when the prompt is disabled
 * @param readOnly {boolean} Prevents file selection (Web: the file picker does not open; Native: `onChange` is not called), also read-only when the prompt is read-only
 * @param onChange {(e?: ChangeEvent<HTMLInputElement>) => void} Called when files are selected. Web: receives the change event of the hidden file input; Native: called without event (`e` is `undefined`) when the button is pressed, opening a picker is up to the caller.
 * @param id {string} Custom id attribute (Web: set on the hidden file `<input>` in place of the default `promptUpload`; Native: set on the button)
 * @param testId {string} Has no effect: it is not mapped to `data-testid` (Web) nor `testID` (Native).
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the button
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the button
 */
const PromptInputFile = forwardRef<PromptInputFileRef, PromptInputFileProps>(
  ({ className, onChange, disabled, readOnly, ...others }, ref) => {
    const { styled } = useTrilogyContext()
    const { isDisabled, isReadonly } = useContext(PromptContext)

    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly
    const classes = hashClass(
      styled,
      clsx('button is-ghost prompt-toolbar-tool icon_only', isDisable && is('disabled'), className),
    )

    const onClick = (e: MouseEvent) => {
      if (isDisable || isReadOnly) e.preventDefault()
    }

    return (
      <label htmlFor='promptUpload'>
        <span ref={ref} className={classes}>
          <Icon name={IconName.PARPERCLIP} />
        </span>
        <input
          disabled={isDisable}
          readOnly={isReadOnly}
          type='file'
          style={{ display: 'none' }}
          id='promptUpload'
          onChange={onChange}
          onClick={onClick}
          {...others}
        />
      </label>
    )
  },
)

PromptInputFile.displayName = ComponentName.PromptInputFile
export default PromptInputFile
