import {
  Children,
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useTabList } from "../list/tabListContext"
import { getTabId, getTabPanelId, useTabs } from "../tabsContext"
import { useTabsIndex } from "../tabsIndex"
import type { TabProps } from "./tab.types"

export type TabRef = HTMLButtonElement
type Props = PropsWithChildren<TabProps>

/**
 * Tab is one option of a tab list. Its children are stacked in a column with the same gap, for example a badge, an icon and a text, above an underline that marks the selected tab. It is selected by a click, or by Enter and Space once focused, and shows its `TabPanel`.
 * @param children {ReactNode} Content of the tab, stacked in a column: texts become the label, other elements (an icon, a `Sticker`) are kept as they are
 * @param value {string | number} Identifies the tab and its panel; defaults to the position of the tab, from 0
 * @param disabled {boolean} Prevents the tab from being selected; defaults to false
 * @param accessibilityLabel {string} Accessible name when the content has no text
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Tab: ForwardRefExoticComponent<Props & RefAttributes<TabRef>> =
  forwardRef<TabRef, Props>(
    (
      {
        value,
        disabled,
        accessibilityLabel,
        testId,
        className,
        style,
        children,
      },
      ref
    ) => {
      const tabs = useTabs()
      const list = useTabList()
      const index = useTabsIndex()
      const tabValue = value ?? index
      const selected = tabs.value === tabValue

      const classes = useHashClass(clsx("tab", className))
      const labelClass = useHashClass("tab-label")
      const labelTextClass = useHashClass("tab-label-text")
      const labelSizerClass = useHashClass("tab-label-sizer")
      // Texts become the label, with a bold invisible copy that keeps the width of the tab when it is selected.
      const content = useMemo(
        () =>
          Children.map(children, (child) =>
            typeof child === "string" || typeof child === "number" ? (
              <span className={labelClass}>
                <span className={labelTextClass}>{child}</span>
                <span className={labelSizerClass} aria-hidden="true">
                  {child}
                </span>
              </span>
            ) : (
              child
            )
          ),
        [children, labelClass, labelTextClass, labelSizerClass]
      )

      return (
        <button
          ref={ref}
          id={getTabId(tabs.baseId, tabValue)}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
          type="button"
          role="tab"
          aria-selected={selected}
          aria-controls={
            selected ? getTabPanelId(tabs.baseId, tabValue) : undefined
          }
          aria-label={accessibilityLabel}
          disabled={disabled}
          tabIndex={list.tabStop === tabValue ? 0 : -1}
          onClick={(event: MouseEvent<HTMLButtonElement>) =>
            tabs.select(tabValue, event)
          }
        >
          {content}
        </button>
      )
    }
  )
Tab.displayName = "Tab"
