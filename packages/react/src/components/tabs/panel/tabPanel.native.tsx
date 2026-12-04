import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTabs } from "../tabsContext"
import { useTabsIndex } from "../tabsIndex"
import type { TabPanelProps } from "./tabPanel.types"

export type TabPanelNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TabPanelProps>

/**
 * TabPanel is the content shown when its tab is selected, and is not rendered otherwise.
 * @param children {ReactNode} Content of the panel
 * @param value {string | number} The value of the tab that shows this panel; defaults to the position of the panel, from 0
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TabPanel: ForwardRefExoticComponent<
  Props & RefAttributes<TabPanelNativeRef>
> = forwardRef<TabPanelNativeRef, Props>(
  ({ value, testId, style, children }, ref) => {
    const tabs = useTabs()
    const index = useTabsIndex()
    const panelValue = value ?? index

    if (tabs.value !== panelValue) return null
    return (
      <View ref={ref} testID={testId} style={style as StyleProp<ViewStyle>}>
        {children}
      </View>
    )
  }
)
TabPanel.displayName = "TabPanel"
