import { GapSize } from '@/components/columns'
import { ComponentName } from '@/components/enumsComponentsName'
import { SpacerSize } from '@/components/spacer'
import { useContext, forwardRef } from 'react'
import { Pressable } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { PromptContext } from '@/components/prompt/context'
import { PromptToolbarNativeRef, PromptToolbarProps } from '@/components/prompt/toolbar/PromptToolbarProps'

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
const PromptToolbar = forwardRef<PromptToolbarNativeRef, PromptToolbarProps>(({ ...others }, ref) => {
  const { textareaRef } = useContext(PromptContext)
  const styles = memoStyles({
    view: {
      flexDirection: 'row',
      gap: GapSize.EIGHT,
      padding: SpacerSize.FOUR,
      alignItems: 'center',
      flexWrap: 'nowrap',
      justifyContent: 'flex-end',
    },
  })
  return <Pressable ref={ref} style={styles.view} onPress={() => textareaRef?.current?.focus()} {...others} />
})

PromptToolbar.displayName = ComponentName.PromptToolbar
export default PromptToolbar
