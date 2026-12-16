import { GapSize } from '@/components/columns'
import { ComponentName } from '@/components/enumsComponentsName'
import { useContext, useEffect, useMemo, Children, forwardRef } from 'react'
import { ScrollView, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { PromptContext } from '@/components/prompt/context'
import { PromptFilesNativeRef, PromptFilesProps } from '@/components/prompt/files/PromptFilesProps'

/**
 * PromptFiles Component
 * Container displaying the files attached to a prompt, in a horizontal scrollable row.
 * @param children {ReactNode} `PromptFile` elements, their count is shared with the prompt (Web: nothing is rendered when empty)
 * @param accessibilityLabel {string} No effect: not forwarded to the rendered container
 * @param testId {string} No effect: not forwarded to the rendered container
 * @param id {string} No effect: not forwarded to the rendered container
 * @param className {string} No effect: not forwarded to the rendered container
 */
const PromptFiles = forwardRef<PromptFilesNativeRef, PromptFilesProps>(({ children }, ref) => {
  const { setFiles } = useContext(PromptContext)
  const childrenLength = useMemo(() => Children.count(children), [children])

  const styles = memoStyles({
    scrollViewContainer: {
      flexDirection: 'row',
      gap: GapSize.EIGHT * 2,
      paddingHorizontal: childrenLength ? GapSize.EIGHT * 2 : undefined,
      paddingTop: childrenLength ? GapSize.EIGHT * 2 : undefined,
    },
  })

  useEffect(() => {
    setFiles(childrenLength)
  }, [childrenLength])

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} ref={ref}>
      <View style={styles.scrollViewContainer}>{children}</View>
    </ScrollView>
  )
})

PromptFiles.displayName = ComponentName.PromptFiles
export default PromptFiles
