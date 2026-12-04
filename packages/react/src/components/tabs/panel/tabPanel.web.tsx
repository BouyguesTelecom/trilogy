import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { getTabId, getTabPanelId, useTabs } from "../tabsContext"
import { useTabsIndex } from "../tabsIndex"
import type { TabPanelProps } from "./tabPanel.types"

export type TabPanelRef = HTMLDivElement
type Props = PropsWithChildren<TabPanelProps>

/**
 * TabPanel is the content shown when its tab is selected, and is not rendered otherwise. It is named by its tab and reachable by keyboard.
 * @param children {ReactNode} Content of the panel
 * @param value {string | number} The value of the tab that shows this panel; defaults to the position of the panel, from 0
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TabPanel: ForwardRefExoticComponent<
  Props & RefAttributes<TabPanelRef>
> = forwardRef<TabPanelRef, Props>(
  ({ value, testId, className, style, children }, ref) => {
    const tabs = useTabs()
    const index = useTabsIndex()
    const panelValue = value ?? index
    const classes = useHashClass(clsx("tab-panel", className))

    if (tabs.value !== panelValue) return null
    return (
      <div
        ref={ref}
        id={getTabPanelId(tabs.baseId, panelValue)}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        role="tabpanel"
        aria-labelledby={getTabId(tabs.baseId, panelValue)}
        tabIndex={0}
      >
        {children}
      </div>
    )
  }
)
TabPanel.displayName = "TabPanel"
