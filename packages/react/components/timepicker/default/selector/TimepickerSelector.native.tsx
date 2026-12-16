import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, View } from 'react-native'
import TimepickerSelectorItem from '@/components/timepicker/default/selector/item/TimepickerSelectorItem.native'

interface SelectItem {
  label: string
  value: string | number
}

interface SelectProps {
  items: SelectItem[]
  value: string | number
  onValueChange: (value: string | number) => void
  visibleItems?: number
}

const itemHeight = 36

/**
 * TimepickerSelector Component
 * Scrollable list of selectable items that centers on the selected one.
 * @param items {SelectItem[]} Items to display, each with a label and a value
 * @param value {string | number} Value of the selected item
 * @param onValueChange {(value: string | number) => void} Called with the value of the picked item; it receives no event.
 * @param visibleItems {number} Number of items visible at once. Default: 5.
 */
export const TimepickerSelector = ({ items, value, onValueChange, visibleItems = 5 }: SelectProps) => {
  const [scrollOffset, setScrollOffset] = useState(0)
  const containerHeight = itemHeight * visibleItems
  const localScrollRef = useRef<ScrollView>(null)
  const selectedIndex = useMemo(() => items.findIndex((item) => item.value === value), [items, value])
  const verticalPadding = (containerHeight - itemHeight) / 2

  useEffect(() => {
    if (localScrollRef.current && selectedIndex >= 0) {
      const targetOffset = selectedIndex * itemHeight
      setScrollOffset(targetOffset)
      setTimeout(() => {
        localScrollRef.current?.scrollTo({ y: targetOffset, animated: false })
      }, 50)
    }
  }, [selectedIndex, itemHeight])

  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollOffset(event.nativeEvent.contentOffset.y)
  }, [])

  const onScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = event.nativeEvent.contentOffset.y
      const index = Math.round(offsetY / itemHeight)
      setScrollOffset(offsetY)
      if (items[index] && items[index].value !== value) {
        onValueChange(items[index].value)
      }
    },
    [items, itemHeight, onValueChange, value],
  )

  return (
    <View style={[styles.container, { height: containerHeight }]}>
      <View
        style={[
          styles.indicator,
          {
            height: itemHeight,
            top: verticalPadding,
            backgroundColor: getColorStyle(TrilogyColor.MAIN),
          },
        ]}
      />

      <ScrollView
        ref={localScrollRef}
        showsVerticalScrollIndicator={false}
        snapToInterval={itemHeight}
        decelerationRate='fast'
        onScroll={onScroll}
        onMomentumScrollEnd={onScrollEnd}
        contentContainerStyle={{
          paddingVertical: verticalPadding,
        }}
        scrollEventThrottle={16}
        nestedScrollEnabled
      >
        <Pressable>
          {items.map((item, index) => (
            <TimepickerSelectorItem key={String(item.value)} item={item} index={index} scrollOffset={scrollOffset} />
          ))}
        </Pressable>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  indicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: -1,
    borderRadius: 8,
  },
})
