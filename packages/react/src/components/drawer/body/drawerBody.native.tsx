import {
  forwardRef,
  useCallback,
  useContext,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import { ScrollView } from "react-native-gesture-handler"

import { DrawerPanContext } from "../drawerContext.native"
import { useDrawerBodyStyles } from "./drawerBody.styles.native"
import type { DrawerBodyProps } from "./drawerBody.types"

/** DrawerBody contains the drawer's scrollable body.
 * @param children {ReactNode} Body content
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DrawerBody: ForwardRefExoticComponent<
  PropsWithChildren<DrawerBodyProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DrawerBodyProps>>(
  ({ children, id, testId, style }, ref) => {
    const styles = useDrawerBodyStyles()
    const pan = useContext(DrawerPanContext)
    const [compact, setCompact] = useState(true)
    const padding = Number(styles.content.view.padding) || 0
    const handleLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const next = event.nativeEvent.layout.height < padding * 4
        setCompact((previous) => (previous === next ? previous : next))
      },
      [padding]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        onLayout={handleLayout}
        style={[styles.base.view, style as StyleProp<ViewStyle>]}
      >
        <ScrollView
          block={pan ?? undefined}
          style={styles.scroll.view}
          contentContainerStyle={[
            styles.content.view,
            compact ? styles.compact.view : undefined,
          ]}
        >
          {children}
        </ScrollView>
      </View>
    )
  }
)
DrawerBody.displayName = "DrawerBody"
