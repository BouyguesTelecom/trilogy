import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { TextColor } from "../../text/text.types"
import { Tab } from "../tab"
import { useTabs } from "../tabsContext"
import { withTabsIndex } from "../tabsIndex"
import { TabListAlign, type TabListProps } from "./tabList.types"
import { TabListContext, type TabListState } from "./tabListContext"
import { getTabEntries, getTabStop } from "./tabListEntries"

type Props = PropsWithChildren<TabListProps>

type ScrollState = { overflow: boolean; previous: boolean; next: boolean }

const NO_SCROLL: ScrollState = { overflow: false, previous: false, next: false }
/** Share of the visible width that an arrow scrolls by. */
const SCROLL_STEP = 0.75

/**
 * TabList is the strip of `Tab`. Arrows appear on each side when the tabs do not fit, and the tabs are cut before them. Arrow keys move the focus between the tabs; Enter and Space select the focused one.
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
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TabList: ForwardRefExoticComponent<
  Props & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, Props>(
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
      className,
      style,
      children,
    },
    ref
  ) => {
    const tabs = useTabs()
    const entries = useMemo(() => getTabEntries(children), [children])
    const content = useMemo(() => withTabsIndex(children, Tab), [children])
    const tabStop = getTabStop(entries, tabs.value)
    const state = useMemo<TabListState>(
      () => ({ color, fullWidth: !!fullWidth, tabStop }),
      [color, fullWidth, tabStop]
    )

    const rootRef = useRef<HTMLDivElement>(null)
    const viewportRef = useRef<HTMLDivElement>(null)
    const tabsRef = useRef<HTMLDivElement>(null)
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement)

    const [scroll, setScroll] = useState<ScrollState>(NO_SCROLL)
    const update = useCallback(() => {
      const root = rootRef.current
      const viewport = viewportRef.current
      const strip = tabsRef.current
      if (!root || !viewport || !strip) return
      // The strip is compared with the width of the whole list, so showing the arrows cannot hide them again.
      const overflow = strip.offsetWidth > root.clientWidth + 1
      const start = Math.abs(viewport.scrollLeft)
      const previous = overflow && start > 1
      const next =
        overflow && start + viewport.clientWidth < viewport.scrollWidth - 1
      setScroll((current) =>
        current.overflow === overflow &&
        current.previous === previous &&
        current.next === next
          ? current
          : { overflow, previous, next }
      )
    }, [])

    useEffect(() => {
      update()
      if (typeof ResizeObserver === "undefined") {
        window.addEventListener("resize", update)
        return () => window.removeEventListener("resize", update)
      }
      const observer = new ResizeObserver(update)
      if (rootRef.current) observer.observe(rootRef.current)
      if (tabsRef.current) observer.observe(tabsRef.current)
      return () => observer.disconnect()
    }, [update, content])

    // Keeps the selected tab in view when it changes or when the arrows appear.
    useEffect(() => {
      const viewport = viewportRef.current
      const selected = tabsRef.current?.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"]'
      )
      if (!viewport || !selected) return
      const left = selected.offsetLeft
      const right = left + selected.offsetWidth
      if (left < viewport.scrollLeft) viewport.scrollLeft = left
      else if (right > viewport.scrollLeft + viewport.clientWidth)
        viewport.scrollLeft = right - viewport.clientWidth
    }, [tabs.value, scroll.overflow])

    const scrollBy = (direction: 1 | -1) =>
      viewportRef.current?.scrollBy?.({
        left: direction * viewportRef.current.clientWidth * SCROLL_STEP,
        behavior: "smooth",
      })

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      const nodes = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>(
          '[role="tab"]:not(:disabled)'
        )
      )
      const from = nodes.indexOf(
        (event.target as HTMLElement).closest<HTMLElement>(
          '[role="tab"]'
        ) as HTMLElement
      )
      if (from < 0) return
      const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
      let next: number
      if (event.key === "Home") next = 0
      else if (event.key === "End") next = nodes.length - 1
      else if (event.key === "ArrowRight")
        next = (from + (rtl ? -1 : 1) + nodes.length) % nodes.length
      else if (event.key === "ArrowLeft")
        next = (from + (rtl ? 1 : -1) + nodes.length) % nodes.length
      else return
      event.preventDefault()
      nodes[next]?.focus()
    }

    const classes = useHashClass(
      clsx(
        "tab-list",
        `tab-list--align-${align}`,
        `tab-list--color-${color}`,
        fullWidth && "tab-list--full-width",
        scroll.overflow && "tab-list--overflow",
        className
      )
    )
    const viewportClass = useHashClass("tab-list-viewport")
    const tabsClass = useHashClass("tab-list-tabs")
    const arrowClass = useHashClass("tab-list-arrow")
    const previousClass = useHashClass("tab-list-arrow--previous")
    const nextClass = useHashClass("tab-list-arrow--next")

    return (
      <TabListContext.Provider value={state}>
        <div
          ref={rootRef}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {scroll.overflow && (
            <button
              type="button"
              className={clsx(arrowClass, previousClass)}
              aria-hidden="true"
              tabIndex={-1}
              disabled={!scroll.previous}
              onClick={() => scrollBy(-1)}
            >
              {previousIcon ?? "<"}
            </button>
          )}
          <div ref={viewportRef} className={viewportClass} onScroll={update}>
            <div
              ref={tabsRef}
              className={tabsClass}
              role="tablist"
              aria-label={accessibilityLabel}
              aria-orientation="horizontal"
              onKeyDown={handleKeyDown}
            >
              {content}
            </div>
          </div>
          {scroll.overflow && (
            <button
              type="button"
              className={clsx(arrowClass, nextClass)}
              aria-hidden="true"
              tabIndex={-1}
              disabled={!scroll.next}
              onClick={() => scrollBy(1)}
            >
              {nextIcon ?? ">"}
            </button>
          )}
        </div>
      </TabListContext.Provider>
    )
  }
)
TabList.displayName = "TabList"
