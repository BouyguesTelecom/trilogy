import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { styles, themedStyles } from "./drawerHeader.styles.native"
import type { DrawerHeaderProps } from "./drawerHeader.types"

export const DrawerHeader: ForwardRefExoticComponent<
  PropsWithChildren<DrawerHeaderProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DrawerHeaderProps>>(
  ({ children, id, testId, style }, ref) => {
    const { mode, theme } = useTrilogyContext()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          styles.baseView,
          themedStyles[theme][mode].baseView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)
DrawerHeader.displayName = "DrawerHeader"
