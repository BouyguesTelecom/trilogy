import {
  forwardRef,
  useId,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import type { TabsProps } from "./tabs.types"
import { TabsContext, type TabsState } from "./tabsContext"
import { useTabsValue } from "./useTabsValue"

export type TabsNativeRef = ComponentRef<typeof View>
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
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Tabs: ForwardRefExoticComponent<
  Props & RefAttributes<TabsNativeRef>
> = forwardRef<TabsNativeRef, Props>(
  (
    { value, defaultValue, onValueChange, id, testId, style, children },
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

    return (
      <TabsContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          style={style as StyleProp<ViewStyle>}
        >
          {children}
        </View>
      </TabsContext.Provider>
    )
  }
)
Tabs.displayName = "Tabs"
