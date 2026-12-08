import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { useDrawerNative } from "../drawerContext.native"
import { styles, themedStyles } from "./drawerClose.styles.native"
import type { DrawerCloseProps } from "./drawerClose.types"

export const DrawerClose: ForwardRefExoticComponent<
  DrawerCloseProps & RefAttributes<ComponentRef<typeof Pressable>>
> = forwardRef<ComponentRef<typeof Pressable>, DrawerCloseProps>(
  ({ accessibilityLabel, children, id, testId, style }, ref) => {
    const state = useDrawerNative()
    const { mode, theme } = useTrilogyContext()
    const handlePress = (event: GestureResponderEvent) =>
      state.setOpen(false, event as unknown as InteractionEvent)
    return (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="button"
        accessibilityLabel={
          accessibilityLabel ?? (children ? undefined : "Close")
        }
        onPress={handlePress}
        style={[
          styles.baseView,
          themedStyles[theme][mode].baseView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {typeof children === "string" ? (
          <Text style={themedStyles[theme][mode].baseText}>{children}</Text>
        ) : (
          children || (
            <Text
              style={[
                themedStyles[theme][mode].baseText,
                themedStyles[theme][mode].iconText,
              ]}
            >
              ×
            </Text>
          )
        )}
      </Pressable>
    )
  }
)
DrawerClose.displayName = "DrawerClose"
