import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName } from '@/components/icon'
import { ListContext } from '@/components/list/context'
import { ListItemNativeRef, ListItemProps } from '@/components/list/item/ListItemProps'
import { Text, TextLevels } from '@/components/text'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { useContext, useEffect, useId, useMemo, forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'

/**
 * ListItem Component
 * Item of a List, with an optional status icon.
 * @param children {ReactNode} Item content. Native: only a string, a number or an element is rendered.
 * @param iconName {IconName | IconNameValues} Icon displayed before the content. Native: replaces the bullet or number.
 * @param status {ListIconStatus | ListIconStatusValues} Status color (SUCCESS|INFO|WARNING|ERROR), applied to the icon. Web: also adds the status class on the item.
 * @param accessibilityLabel {string} Declared by `Accessibility` but not read by ListItem: no effect.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ListItem = forwardRef<ListItemNativeRef, ListItemProps>(
  ({ children, status, iconName, testId }, ref): JSX.Element => {
    const id = useId()
    const { ordered, chilIndexes, setChildIndexes, divider } = useContext(ListContext)
    const isLastItem = chilIndexes[chilIndexes.length - 1] === id

    useEffect(() => {
      setChildIndexes((prev) => [...prev, id])
    }, [id])

    const styles = memoStyles({
      text: {
        paddingHorizontal: 16,
      },
      content: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: iconName ? 8 : 2,
        borderBottomWidth: divider && !isLastItem ? 1 : 0,
        borderBottomColor: getColorStyle(TrilogyColor.NEUTRAL),
      },
      disc: {
        alignSelf: 'center',
        width: 4,
        height: 4,
        backgroundColor: getColorStyle(TrilogyColor.MAIN),
        borderRadius: 4,
      },
    })

    const getComponent = useMemo(() => {
      if (typeof children === 'object') return <View style={styles.text}>{children}</View>
      if (['string', 'number'].includes(typeof children)) {
        return (
          <Text style={styles.text} level={TextLevels.ONE}>
            {children}
          </Text>
        )
      }
    }, [children])

    return (
      <View ref={ref} style={[styles.content]} testID={testId}>
        {ordered && !iconName && (
          <View>
            <Text typo={[TypographyBold.TEXT_WEIGHT_SEMIBOLD]}>{chilIndexes.indexOf(id) + 1}.</Text>
          </View>
        )}
        {!iconName && !ordered && (
          <View>
            <View style={styles.disc} />
          </View>
        )}
        {iconName && (
          <View>
            <Icon size='small' name={iconName as IconName} color={status} />
          </View>
        )}
        <View style={{ flexGrow: 1 }}>{getComponent}</View>
      </View>
    )
  },
)

ListItem.displayName = ComponentName.ListItem

export default ListItem
