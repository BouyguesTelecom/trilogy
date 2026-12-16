import { ComponentName } from '@/components/enumsComponentsName'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useEffect, useState, forwardRef } from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { Theme } from '@/constants/theme'
import { memoStyles } from '@/helpers/memoStyles'
import { SegmentControlItemNativeRef, SegmentControlItemProps } from '@/components/segment-control/item/SegmentControlItemProps'

/**
 * SegmentControlItem Component
 * Single segment of a SegmentControl.
 * @param children {ReactNode} Segment content; Native renders it only when it is a string
 * @param active {boolean} Marks the segment as active
 * @param disabled {boolean} Disables the segment
 * @param onClick {ClickEvent} Called with the click event when the segment is clicked; not called when disabled on Native
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const SegmentControlItem = forwardRef<SegmentControlItemNativeRef, SegmentControlItemProps>(
  ({ active, children, onClick, disabled, ...others }, ref): JSX.Element => {
    const [activeItem, setActiveItem] = useState<boolean>(active || false)

    const styles = memoStyles({
      tabsItem: {
        flexDirection: 'column',
        flex: 1,
        marginRight: 4,
        borderRadius: Theme.radius.sm,
        alignItems: 'center',
        backgroundColor:
          (activeItem && getColorStyle(TrilogyColor.MAIN)) ||
          (disabled && getColorStyle(TrilogyColor.DISABLED_FADE)) ||
          getColorStyle(TrilogyColor.BACKGROUND),
      },
      text: {
        paddingHorizontal: 10,
        color:
          (activeItem && getColorStyle(TrilogyColor.BACKGROUND)) ||
          (!activeItem && disabled && getColorStyle(TrilogyColor.DISABLED)) ||
          getColorStyle(TrilogyColor.MAIN),
        marginVertical: 12,
        fontSize: 16,
        textAlign: 'center',
        textAlignVertical: 'center',
        fontWeight: activeItem ? '600' : 'normal',
      },
    })

    useEffect(() => {
      setActiveItem(active || false)
    }, [active])

    return (
      <TouchableOpacity
        ref={ref}
        disabled={disabled}
        style={[styles.tabsItem]}
        onPress={(e?: unknown) => {
          if (!disabled) {
            setActiveItem(active || false)
            if (onClick) {
              onClick(e)
            }
          }
        }}
        {...others}
      >
        {children && typeof children.valueOf() === 'string' && (
          <Text style={styles.text} ellipsizeMode={'tail'} numberOfLines={1}>
            {String(children)}
          </Text>
        )}
      </TouchableOpacity>
    )
  },
)

SegmentControlItem.displayName = ComponentName.SegmentControlItem

export default SegmentControlItem
