import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { TabPanel } from "../panel"
import { withTabsIndex } from "../tabsIndex"
import type { TabPanelsProps } from "./tabPanels.types"

export type TabPanelsNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TabPanelsProps>

/**
 * TabPanels holds the `TabPanel` of a `Tabs`. Only the panel of the selected tab is displayed.
 * @param children {ReactNode} `TabPanel` children, in the order of the tabs
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TabPanels: ForwardRefExoticComponent<
  Props & RefAttributes<TabPanelsNativeRef>
> = forwardRef<TabPanelsNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const content = useMemo(() => withTabsIndex(children, TabPanel), [children])
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={style as StyleProp<ViewStyle>}
      >
        {content}
      </View>
    )
  }
)
TabPanels.displayName = "TabPanels"
