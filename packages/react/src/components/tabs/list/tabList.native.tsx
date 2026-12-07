import {
  forwardRef,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { TextColor } from "../../text/text.types"
import { Tab } from "../tab"
import { useTabs } from "../tabsContext"
import { withTabsIndex } from "../tabsIndex"
import { themedStyles } from "./tabList.styles.native"
import { TabListAlign, type TabListProps } from "./tabList.types"
import { TabListContext, type TabListState } from "./tabListContext"
import { getTabEntries, getTabStop } from "./tabListEntries"

export type TabListNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TabListProps>

type ScrollReach = { overflow: boolean; previous: boolean; next: boolean }

const NO_SCROLL: ScrollReach = { overflow: false, previous: false, next: false }
/** Share of the visible width that an arrow scrolls by. */
const SCROLL_STEP = 0.75

const styles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "stretch", alignSelf: "stretch" },
  scroll: { flexShrink: 1, flexGrow: 1 },
  contentStart: { flexGrow: 1, justifyContent: "flex-start" },
  contentCenter: { flexGrow: 1, justifyContent: "center" },
  contentEnd: { flexGrow: 1, justifyContent: "flex-end" },
  arrow: { alignItems: "center", justifyContent: "center" },
  disabled: { opacity: 0.3 },
})

/**
 * TabList is the strip of `Tab`. Arrows appear on each side when the tabs do not fit, and the tabs are cut before them. Each tab is read by the screen reader in turn, so the arrows are hidden from it.
 * @param children {ReactNode} `Tab` children
 * @param align {TabListAlign | `${TabListAlign}`} Places the tabs when they do not fill the width: `start`, `center` or `end`; defaults to `center`
 * @param fullWidth {boolean} Makes every tab grow so that together they fill the width; defaults to false
 * @param color {TextColor | `${TextColor}`} Color of the text, icon and underline of the tabs; `inverse` is for a dark background; defaults to `primary`
 * @param previousIcon {ReactNode} Content of the arrow toward the start; defaults to `<`
 * @param nextIcon {ReactNode} Content of the arrow toward the end; defaults to `>`
 * @param accessibilityLabel {string} Accessible name of the list of tabs
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TabList: ForwardRefExoticComponent<
  Props & RefAttributes<TabListNativeRef>
> = forwardRef<TabListNativeRef, Props>(
  (
    {
      align = TabListAlign.center,
      fullWidth,
      color = TextColor.primary,
      previousIcon,
      nextIcon,
      accessibilityLabel,
      id,
      testId,
      style,
      children,
    },
    ref
  ) => {
    const tabs = useTabs()
    const { mode } = useTrilogyContext()
    const entries = useMemo(() => getTabEntries(children), [children])
    const content = useMemo(() => withTabsIndex(children, Tab), [children])
    const tabStop = getTabStop(entries, tabs.value)
    const state = useMemo<TabListState>(
      () => ({ color, fullWidth: !!fullWidth, tabStop }),
      [color, fullWidth, tabStop]
    )

    const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null)
    const sizes = useRef({ root: 0, viewport: 0, content: 0, offset: 0 })
    const [view, setView] = useState<ScrollReach>(NO_SCROLL)
    const refresh = useCallback(() => {
      const { root, viewport, content: total, offset } = sizes.current
      // The content is compared with the width of the whole list, so showing the arrows cannot hide them again.
      const overflow = root > 0 && total > root + 1
      const previous = overflow && offset > 1
      const next = overflow && offset + viewport < total - 1
      setView((current) =>
        current.overflow === overflow &&
        current.previous === previous &&
        current.next === next
          ? current
          : { overflow, previous, next }
      )
    }, [])
    const handleRootLayout = useCallback(
      (event: LayoutChangeEvent) => {
        sizes.current.root = event.nativeEvent.layout.width
        refresh()
      },
      [refresh]
    )
    const handleViewportLayout = useCallback(
      (event: LayoutChangeEvent) => {
        sizes.current.viewport = event.nativeEvent.layout.width
        refresh()
      },
      [refresh]
    )
    const handleContentSize = useCallback(
      (width: number) => {
        sizes.current.content = width
        refresh()
      },
      [refresh]
    )
    const handleScroll = useCallback(
      (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        sizes.current.offset = event.nativeEvent.contentOffset.x
        refresh()
      },
      [refresh]
    )
    const scrollBy = useCallback((direction: 1 | -1) => {
      const { viewport, content: total, offset } = sizes.current
      const x = offset + direction * viewport * SCROLL_STEP
      scrollRef.current?.scrollTo({
        x: Math.max(0, Math.min(total - viewport, x)),
        animated: true,
      })
    }, [])
    const scrollToPrevious = useCallback(() => scrollBy(-1), [scrollBy])
    const scrollToNext = useCallback(() => scrollBy(1), [scrollBy])

    const hidden = {
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants" as const,
    }

    return (
      <TabListContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          style={[styles.root, style as StyleProp<ViewStyle>]}
          onLayout={handleRootLayout}
        >
          {view.overflow && (
            <Pressable
              testID="tab-list-previous"
              {...hidden}
              disabled={!view.previous}
              style={[
                styles.arrow,
                themedStyles.default[mode].arrow,
                !view.previous && styles.disabled,
              ]}
              onPress={scrollToPrevious}
            >
              {previousIcon ?? (
                <Text style={themedStyles.default[mode][`arrowText_${color}`]}>
                  {"<"}
                </Text>
              )}
            </Pressable>
          )}
          <ScrollView
            ref={scrollRef}
            testID="tab-list-scroll"
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            style={styles.scroll}
            contentContainerStyle={
              align === TabListAlign.start
                ? styles.contentStart
                : align === TabListAlign.end
                  ? styles.contentEnd
                  : styles.contentCenter
            }
            accessibilityRole="tablist"
            accessibilityLabel={accessibilityLabel}
            onLayout={handleViewportLayout}
            onContentSizeChange={handleContentSize}
            onScroll={handleScroll}
          >
            {content}
          </ScrollView>
          {view.overflow && (
            <Pressable
              testID="tab-list-next"
              {...hidden}
              disabled={!view.next}
              style={[
                styles.arrow,
                themedStyles.default[mode].arrow,
                !view.next && styles.disabled,
              ]}
              onPress={scrollToNext}
            >
              {nextIcon ?? (
                <Text style={themedStyles.default[mode][`arrowText_${color}`]}>
                  {">"}
                </Text>
              )}
            </Pressable>
          )}
        </View>
      </TabListContext.Provider>
    )
  }
)
TabList.displayName = "TabList"
