import { FlatList } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { TrilogyColor, getColorStyle } from '@/objects/facets/Color'
import AutoCompleteItemNative from '@/components/autocomplete/item/AutoCompleteIem.native'
import { AutoCompleteMenuProps } from '@/components/autocomplete/menu/AutoCompleteMenuProps'
import { Theme } from '@/constants/theme'

/**
 * AutoCompleteMenu Component
 * List of suggestions displayed under an AutoComplete input.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Menu items (AutoCompleteItem components)
 * @param absolute {boolean} Absolute position of the menu
 * @param fullwidth {boolean} Full width of the menu
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param suggestions {string[]} Suggestions displayed in the list
 * @param handleSelectItem {(text: string) => void} Called with the suggestion when it is pressed
 */
const AutoCompleteMenuNative = ({ suggestions, handleSelectItem }: AutoCompleteMenuProps): JSX.Element => {
  const styles = memoStyles({
    list: {
      marginTop: 6,
      marginBottom: 6,
      backgroundColor: getColorStyle(TrilogyColor.BACKGROUND),
      borderWidth: 1,
      borderRadius: Theme.radius.md,
      borderColor: getColorStyle(TrilogyColor.STROKE),
      width: '100%',
      maxHeight: 165,
      flexGrow: 1,
    },
  })

  return (
    <FlatList
      keyboardShouldPersistTaps='handled'
      nestedScrollEnabled
      scrollEnabled={true}
      style={styles.list}
      data={suggestions}
      renderItem={({ item }) =>
        AutoCompleteItemNative({
          item: item,
          onSelect: () => {
            handleSelectItem && handleSelectItem(item)
          },
        })
      }
      keyExtractor={(item, index) => String(index)}
    />
  )
}

export default AutoCompleteMenuNative
