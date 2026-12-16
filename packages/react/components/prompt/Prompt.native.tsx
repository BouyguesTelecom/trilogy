import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useContext, forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { ComponentName } from '@/components/enumsComponentsName'
import { PromptNativeRef, PromptProps } from '@/components/prompt/PromptProps'
import { PromptContext, PromptProvider } from '@/components/prompt/context'
import { Theme } from '@/constants/theme'

const PromptElm = forwardRef<PromptNativeRef, PromptProps>(({ disabled, ...others }, ref) => {
  const { isFocused, isDisabled } = useContext(PromptContext)

  const styles = memoStyles({
    view: {
      borderWidth: isFocused ? 2 : 1,
      borderRadius: Theme.radius.sm,
      borderColor: getColorStyle(TrilogyColor[isFocused ? 'MAIN' : isDisabled ? 'DISABLED' : 'STROKE']),
      margin: isFocused ? -1 : undefined,
      backgroundColor: getColorStyle(disabled ? TrilogyColor.DISABLED_FADE : TrilogyColor.BACKGROUND),
    },
  })
  return <View ref={ref} style={styles.view} {...others} />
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
const Prompt = forwardRef<PromptNativeRef, PromptProps>(
  ({ disabled = false, readOnly = false, ...others }, ref) => {
    return (
      <PromptProvider isDisabled={disabled} isReadonly={readOnly}>
        <PromptElm ref={ref} disabled={disabled} {...others} />
      </PromptProvider>
    )
  },
)

Prompt.displayName = ComponentName.Prompt
export default Prompt
