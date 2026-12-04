import {
  forwardRef,
  useId,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { TabsProps } from "./tabs.types"
import { TabsContext, type TabsState } from "./tabsContext"
import { useTabsValue } from "./useTabsValue"

type Props = PropsWithChildren<TabsProps>

/**
 * Tabs groups a `TabList` of `Tab` and the `TabPanels` they show. Exactly one tab is selected, and its panel is the one displayed.
 * @param children {ReactNode} A `TabList` and `TabPanels`
 * @param value {string | number} Controls the selected tab, by its value
 * @param defaultValue {string | number} Initially selected tab when uncontrolled; defaults to 0, the first tab
 * @param onValueChange {(value: string | number, event: InteractionEvent) => void} Reports the chosen tab and the event that chose it
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Tabs: ForwardRefExoticComponent<
  Props & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, Props>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      id,
      testId,
      className,
      style,
      children,
    },
    ref
  ) => {
    const baseId = useId()
    const { value: current, select } = useTabsValue({
      value,
      defaultValue,
      onValueChange,
    })
    const state = useMemo<TabsState>(
      () => ({ value: current, baseId, select }),
      [current, baseId, select]
    )
    const classes = useHashClass(clsx("tabs", className))

    return (
      <TabsContext.Provider value={state}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {children}
        </div>
      </TabsContext.Provider>
    )
  }
)
Tabs.displayName = "Tabs"
