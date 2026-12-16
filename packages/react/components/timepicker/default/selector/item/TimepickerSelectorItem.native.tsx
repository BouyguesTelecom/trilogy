import { Text } from '@/components/text'
import { TypographyAlign } from '@/objects/Typography/TypographyAlign'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { useMemo } from 'react'
import { Platform, StyleSheet, View } from 'react-native'

interface SelectItem {
  label: string
  value: string | number
}

interface WheelItemProps {
  item: SelectItem
  index: number
  scrollOffset: number
}

const itemHeight = 36

const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max)

/**
 * TimepickerSelectorItem Component
 * Single item of a timepicker selector.
 * @param item {SelectItem} Item to display, with a label and a value
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param isSelected {boolean} Marks the item as selected
 * @param onClick {() => void} Called when the item is clicked; it receives no event.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param index {number} Position of the item in the list, used to compute its distance to the scroll offset
 * @param scrollOffset {number} Current vertical scroll offset, used to scale and fade the item
 */
const TimepickerSelectorItem = ({ item, index, scrollOffset }: WheelItemProps) => {
  const position = index * itemHeight
  const distance = Math.abs(scrollOffset - position)

  const computedStyle = useMemo(() => {
    const opacity = clamp(1 - distance / (itemHeight * 2.5), 0.15, 1)
    const scale = clamp(1.1 - (distance / (itemHeight * 2)) * 0.25, 0.85, 1.1)
    const isActive = distance < itemHeight / 2

    return { opacity, scale, isActive }
  }, [distance, itemHeight])

  return (
    <View
      style={[
        styles.itemContainer,
        {
          height: itemHeight,
          opacity: computedStyle.opacity,
          transform: [{ scale: computedStyle.scale }],
        },
      ]}
    >
      <Text
        typo={
          computedStyle.isActive
            ? [TypographyAlign.TEXT_CENTERED, TypographyColor.TEXT_WHITE]
            : [TypographyAlign.TEXT_CENTERED]
        }
        style={{ lineHeight: Platform.OS === 'ios' ? 0 : undefined }}
      >
        {item.label}
      </Text>
    </View>
  )
}

export default TimepickerSelectorItem

const styles = StyleSheet.create({
  itemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
})
