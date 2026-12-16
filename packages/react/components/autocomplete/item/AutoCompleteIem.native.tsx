import { getLabel } from '@/components/autocomplete/Autocomplete.helpers'
import { Text } from '@/components/text'
import { StyleSheet, TouchableOpacity } from 'react-native'
import { AutoCompleteItemProps } from '@/components/autocomplete/item/AutoCompleteItemProps'

/**
 * AutoCompleteItem Component
 * Single suggestion of an AutoCompleteMenu.
 * @param item {string | Item} Item value, a string or a `{ label, data }` item
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param className {string} No effect: not read by the component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {string | ReactNode} Content of the item
 * @param active {boolean} Highlights the item as the active suggestion
 * @param suggestionSelected {(value: T) => void} Called with `item` when the item is clicked
 * @param id {string} Custom id attribute
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param onSelect {() => void} Called without arguments when the item is pressed
 */
const AutoCompleteItemNative = ({ item, testId, onSelect }: AutoCompleteItemProps): JSX.Element => {
  return (
    <TouchableOpacity style={styles.itemList} onPress={onSelect} testID={testId}>
      <Text>{getLabel(item)}</Text>
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
  itemList: {
    padding: 10,
  },
})

export default AutoCompleteItemNative
