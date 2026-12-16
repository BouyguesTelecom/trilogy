import { ComponentName } from '@/components/enumsComponentsName'
import { ListNativeRef, ListProps } from '@/components/list/ListProps'
import { ListContext } from '@/components/list/context'
import { forwardRef, useState } from 'react'
import { memoStyles } from '@/helpers/memoStyles'
import { getSpacingStyle } from '@/objects/facets/Spacing'
import { View } from 'react-native'

/**
 * List Component
 * Bulleted or numbered list of ListItem components.
 * @param children {ReactNode} List items (ListItem components)
 * @param divider {boolean} Displays a divider between the items
 * @param ordered {boolean} Displays a numbered list (`ol` on Web) instead of a bulleted one (`ul`). Default: false.
 * @param gap {Spacing | `${Spacing}`} Space between items (NONE|XXS|XS|SM|MD|LG|XL|XXL|XXXL values `none|xxs|xs|sm|md|lg|xl|xxl|xxxl`). Native: 0, 4, 8, 12, 16, 24, 32, 48 or 64 px.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the view
 */
const List = forwardRef<ListNativeRef, ListProps>(
  ({ children, ordered = false, divider = false, gap, testId, ...others }, ref): JSX.Element => {
    const [chilIndexes, setChildIndexes] = useState<string[]>([])

    const styles = memoStyles({
      list: {
        gap: gap ? getSpacingStyle(gap) : undefined,
      },
    })

    return (
      <ListContext.Provider value={{ ordered, divider, chilIndexes, setChildIndexes }}>
        <View ref={ref} testID={testId} style={styles.list} {...others}>
          {children}
        </View>
      </ListContext.Provider>
    )
  },
)

List.displayName = ComponentName.List

export default List
