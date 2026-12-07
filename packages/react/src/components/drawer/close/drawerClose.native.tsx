import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useDrawerNative } from "../drawerContext.native"
import { themedStyles } from "./drawerClose.styles.native"
import type { DrawerCloseProps } from "./drawerClose.types"

const styles = StyleSheet.create({
  baseView: {
    alignItems: "flex-end",
    justifyContent: "center",
    flexShrink: 0,
  },
})

export const DrawerClose: ForwardRefExoticComponent<
  DrawerCloseProps & RefAttributes<ComponentRef<typeof Pressable>>
> = forwardRef<ComponentRef<typeof Pressable>, DrawerCloseProps>(
  ({ accessibilityLabel, children, id, testId, style }, ref) => {
    const state = useDrawerNative()
    const { mode } = useTrilogyContext()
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
          themedStyles.default[mode].baseView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {typeof children === "string" ? (
          <Text style={themedStyles.default[mode].baseText}>{children}</Text>
        ) : (
          children || (
            <Text
              style={[
                themedStyles.default[mode].baseText,
                themedStyles.default[mode].iconText,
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
