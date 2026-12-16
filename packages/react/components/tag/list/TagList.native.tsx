import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { TagListNativeRef, TagListProps } from '@/components/tag/list/TagListProps'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * TagList Component
 * Container that lays out several Tag elements.
 * @param children {ReactNode} Tag elements of the list.
 * @param id {string} Id of the list element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the tags (START|CENTER|END).
 * @param marginless {boolean} Removes the margin of the list.
 * @param testId {string} Test id set as `data-testid` on the list.
 * @param className {string} Additional CSS classes on the list.
 */
const TagList = forwardRef<TagListNativeRef, TagListProps>(({ children, ...others }, ref): JSX.Element => {
  const styles = memoStyles({
    tagList: {
      width: '100%',
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 4
    },
    centered: {
      alignSelf: 'center',
    },
    gapless: {
      margin: 0,
      padding: 0,
    },
  })

  return (
    <View ref={ref} style={[styles.tagList]} {...others}>
      {children}
    </View>
  )
})

TagList.displayName = ComponentName.TagList

export default TagList
