import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { PromptContext } from '@/components/prompt/context'
import { TrilogyColor } from '@/objects/facets/Color'
import { useContext, forwardRef } from 'react'
import {  } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import PromptButton from '@/components/prompt/toolbar/tools/button/PromptButton.native'
import { PromptInputFileNativeRef, PromptInputFileProps } from '@/components/prompt/toolbar/tools/inputFile/PromptInputFileProps'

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
const PromptInputFile = forwardRef<PromptInputFileNativeRef, PromptInputFileProps>(
  ({ onChange, disabled, readOnly, ...others }, ref) => {
    const { isDisabled } = useContext(PromptContext)
    const isDisable = isDisabled || disabled

    const styles = memoStyles({
      icon: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: 36,
      },
    })

    return (
      <PromptButton
        disabled={disabled}
        readOnly={readOnly}
        ref={ref}
        onClick={() => {
          if (onChange) onChange()
        }}
        {...others}
      >
        <Icon
          color={isDisable ? TrilogyColor.DISABLED : TrilogyColor.MAIN}
          size={IconSize.SMALLER}
          name={IconName.PARPERCLIP}
          {...{
            style: styles.icon,
          }}
        />
      </PromptButton>
    )
  },
)

PromptInputFile.displayName = ComponentName.PromptInputFile
export default PromptInputFile
