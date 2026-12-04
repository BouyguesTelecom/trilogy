import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { TabPanel } from "../panel"
import { withTabsIndex } from "../tabsIndex"
import type { TabPanelsProps } from "./tabPanels.types"

export type TabPanelsRef = HTMLDivElement
type Props = PropsWithChildren<TabPanelsProps>

/**
 * TabPanels holds the `TabPanel` of a `Tabs`. Only the panel of the selected tab is displayed.
 * @param children {ReactNode} `TabPanel` children, in the order of the tabs
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TabPanels: ForwardRefExoticComponent<
  Props & RefAttributes<TabPanelsRef>
> = forwardRef<TabPanelsRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const classes = useHashClass(clsx("tab-panels", className))
    const content = useMemo(() => withTabsIndex(children, TabPanel), [children])
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {content}
      </div>
    )
  }
)
TabPanels.displayName = "TabPanels"
