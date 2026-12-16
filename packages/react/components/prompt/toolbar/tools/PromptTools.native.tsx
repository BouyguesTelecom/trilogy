import { GapSize } from '@/components/columns'
import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { PromptToolsNativeRef, PromptToolsProps } from '@/components/prompt/toolbar/tools/PromptToolsProps'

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
const PromptTools = forwardRef<PromptToolsNativeRef, PromptToolsProps>(({ ...others }, ref) => {
  const styles = memoStyles({
    view: {
      flexDirection: 'row',
      gap: GapSize.EIGHT,
      alignItems: 'center',
      marginRight: 'auto',
      flexWrap: 'nowrap',
      maxWidth: '50%',
    },
  })

  return <View ref={ref} style={styles.view} {...others} />
})

PromptTools.displayName = ComponentName.PromptTools
export default PromptTools
