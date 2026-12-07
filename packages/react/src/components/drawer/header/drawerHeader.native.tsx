import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./drawerHeader.styles.native"
import type { DrawerHeaderProps } from "./drawerHeader.types"

const styles = StyleSheet.create({
  baseView: {
    flexDirection: "row",
    flexWrap: "wrap",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "space-between",
  },
})

export const DrawerHeader: ForwardRefExoticComponent<
  PropsWithChildren<DrawerHeaderProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DrawerHeaderProps>>(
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
DrawerHeader.displayName = "DrawerHeader"
