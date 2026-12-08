import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { styles, themedStyles } from "./drawerFooter.styles.native"
import type { DrawerFooterProps } from "./drawerFooter.types"

/** DrawerFooter contains actions at the bottom of the drawer.
 * @param children {ReactNode} Footer content
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DrawerFooter: ForwardRefExoticComponent<
  PropsWithChildren<DrawerFooterProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DrawerFooterProps>>(
  ({ children, id, testId, style }, ref) => {
    const { mode } = useTrilogyContext()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          styles.baseView,
          themedStyles.default[mode].baseView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)
DrawerFooter.displayName = "DrawerFooter"
