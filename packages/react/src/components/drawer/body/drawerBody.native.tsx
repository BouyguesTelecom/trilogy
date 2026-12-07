import {
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import { ScrollView } from "react-native-gesture-handler"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { DrawerNativeContext, DrawerPanContext } from "../drawerContext.native"
import { themedStyles } from "./drawerBody.styles.native"
import type { DrawerBodyProps } from "./drawerBody.types"

const styles = StyleSheet.create({
  baseView: { flexShrink: 1, minHeight: 0 },
  scrollView: { flexGrow: 0, flexShrink: 1 },
  compactView: { paddingVertical: 0 },
})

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
    const { mode } = useTrilogyContext()
    const panState = useContext(DrawerPanContext)
    const pan = panState?.pan
    const state = useContext(DrawerNativeContext)
    const horizontal = state?.side === "left" || state?.side === "right"
    const [compact, setCompact] = useState(true)
    const padding = Number(themedStyles.default[mode].contentView.padding) || 0
    const setBodyAtTop = panState?.setBodyAtTop
    useEffect(() => {
      setBodyAtTop?.(true)
    }, [setBodyAtTop])
    const handleScroll = useCallback(
      (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        setBodyAtTop?.(event.nativeEvent.contentOffset.y <= 0)
      },
      [setBodyAtTop]
    )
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
        style={[
          styles.baseView,
          themedStyles.default[mode].baseView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        <ScrollView
          block={horizontal || panState?.bodyWaitsForPan ? undefined : pan}
          requireToFail={
            horizontal || panState?.bodyWaitsForPan ? pan : undefined
          }
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.scrollView}
          contentContainerStyle={[
            themedStyles.default[mode].contentView,
            compact ? styles.compactView : undefined,
          ]}
        >
          {children}
        </ScrollView>
      </View>
    )
  }
)
DrawerBody.displayName = "DrawerBody"
