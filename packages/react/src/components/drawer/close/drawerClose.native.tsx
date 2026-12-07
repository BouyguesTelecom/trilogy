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

import { useDrawerNative } from "../drawerContext.native"
import { useDrawerCloseStyles } from "./drawerClose.styles.native"
import type { DrawerCloseProps } from "./drawerClose.types"

export const DrawerClose: ForwardRefExoticComponent<
  DrawerCloseProps & RefAttributes<ComponentRef<typeof Pressable>>
> = forwardRef<ComponentRef<typeof Pressable>, DrawerCloseProps>(
  ({ accessibilityLabel, children, id, testId, style }, ref) => {
    const state = useDrawerNative()
    const styles = useDrawerCloseStyles()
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
        style={[styles.base.view, style as StyleProp<ViewStyle>]}
      >
        {typeof children === "string" ? (
          <Text style={styles.base.text}>{children}</Text>
        ) : (
          children || (
            <Text style={[styles.base.text, styles.icon.text]}>×</Text>
          )
        )}
      </Pressable>
    )
  }
)
DrawerClose.displayName = "DrawerClose"
