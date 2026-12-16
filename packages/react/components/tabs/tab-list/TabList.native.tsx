import { ComponentName } from '@/components/enumsComponentsName'
import { Icon } from '@/components/icon'
import { TabsContext } from '@/components/tabs/context'
import Tab from '@/components/tabs/tab-list/tab/Tab'
import { TabListNativeRef, TabListProps } from '@/components/tabs/tab-list/TabListProps'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { Children, forwardRef, isValidElement, useCallback, useContext, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { LayoutChangeEvent, LayoutRectangle, NativeScrollEvent, NativeSyntheticEvent, ScrollView, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'

/**
 * TabList Component
 * Scrollable list of Tab items with scroll arrows when the tabs overflow.
 * @param children {ReactNode} Tab elements; other children are not rendered.
 * @param id {string} Id of the list element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Align | AlignValues | Alignable | AlignableValues} Alignment of the tabs (START|CENTER|END|STRETCH). Default: START.
 * @param testId {string} Test id set as `data-testid` on the list.
 * @param className {string} Additional CSS classes on the list.
 */
const TabList = forwardRef<TabListNativeRef, TabListProps>(({ children, ...others }, ref) => {
  const { inverted, fullwidth } = useContext(TabsContext)
  const TabListRef = useRef<ScrollView>(null)
  const paddingHorizontalTab = 12
  const negativeGap = -35

  const [tabsWidth, setTabsWidth] = useState<number>(0)
  const [tabListWidth, setTabListWidth] = useState<number>(0)
  const [scrollLeft, setScrollLeft] = useState<number>(0)
  const [tabFocused, setTabFocused] = useState<number>(0)
  const [tabElms, setTabElms] = useState<LayoutRectangle[]>([])

  useImperativeHandle(ref, () => TabListRef.current as ScrollView)

  const styles = memoStyles({
    tabList: {
      flexDirection: 'row',
      backgroundColor: getColorStyle(inverted ? TrilogyColor.MAIN : 'transparent'),
    },
    arrow: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
  })

  const isVisibleArrowLeft = useMemo(() => {
    if (!tabElms.length || !tabElms[0]) return false
    return scrollLeft > tabElms[0].width / 2
  }, [tabElms, scrollLeft])

  const isVisibleArrowRight = useMemo(
    () => tabListWidth - tabsWidth - scrollLeft > negativeGap,
    [tabListWidth, tabsWidth, scrollLeft],
  )

  const handleScrollList = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrollLeft = e.nativeEvent.contentOffset.x
      const scrollPosition = tabElms.findIndex(
        (tab) => scrollLeft >= tab.x - paddingHorizontalTab && scrollLeft <= tab.x + tab.width - paddingHorizontalTab,
      )
      setTabFocused(scrollPosition)
      setScrollLeft(scrollLeft)
    },
    [tabElms],
  )

  const scrollWithArrow = useCallback(
    (direction: number) => {
      if (tabElms.length) {
        const nextTab = tabFocused + direction
        const nextPosition = tabElms[nextTab === -1 ? 0 : nextTab]
        nextPosition && TabListRef.current?.scrollTo({ x: nextPosition.x + 1, animated: true })
      }
    },
    [tabFocused, TabListRef, tabElms],
  )

  const onClickPrev = useCallback(() => {
    isVisibleArrowLeft && scrollWithArrow(-1)
  }, [scrollWithArrow, isVisibleArrowLeft])

  const onClickNext = useCallback(() => {
    isVisibleArrowRight && scrollWithArrow(1)
  }, [scrollWithArrow, isVisibleArrowRight])

  return (
    <View style={{ flexDirection: 'row' }} onLayout={(e) => setTabsWidth(e.nativeEvent.layout.width)}>
      {tabListWidth > tabsWidth && (
        <View style={styles.arrow}>
          <Icon
            name='tri-arrow-left'
            align='ALIGNED_CENTER'
            color={isVisibleArrowLeft ? undefined : 'transparent'}
            onClick={onClickPrev}
          />
        </View>
      )}
      <ScrollView
        scrollEnabled={fullwidth ? false : undefined}
        ref={TabListRef}
        scrollEventThrottle={16}
        onContentSizeChange={(w) => setTabListWidth(w)}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.tabList, fullwidth && { flex: 1 }]}
        onScroll={handleScrollList}
        contentContainerStyle={{
          flexGrow: fullwidth ? 1 : undefined,
          flex: fullwidth ? 1 : undefined,
        }}
        {...others}
      >
        {Children.map(children, (child, index) => {
          if (!isValidElement(child)) return false
          return (
            <Tab
              onLayout={(e: LayoutChangeEvent) => {
                e.persist()
                setTabElms((prev) => {
                  const updatedArray = [...prev]
                  updatedArray[index] = e.nativeEvent.layout
                  return updatedArray
                })
              }}
              index={index}
              {...child.props}
            />
          )
        })}
      </ScrollView>
      {tabListWidth > tabsWidth && (
        <View style={styles.arrow}>
          <Icon
            name='tri-arrow-right'
            align='ALIGNED_CENTER'
            color={isVisibleArrowRight ? undefined : 'transparent'}
            onClick={onClickNext}
          />
        </View>
      )}
    </View>
  )
})

TabList.displayName = ComponentName.TabList
export default TabList
