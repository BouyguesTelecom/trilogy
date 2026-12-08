import {
  Children,
  forwardRef,
  useCallback,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { useDropdown } from "../dropdownContext"
import { styles, themedStyles } from "./dropdownItem.styles.native"
import type { DropdownItemProps } from "./dropdownItem.types"

/** DropdownItem selects an action and closes the menu.
 * @param children {ReactNode} Item content
 * @param active {boolean} Current selection; defaults to false
 * @param disabled {boolean} Prevents selection; defaults to false
 * @param onSelect {(event: ClickEvent) => void} Called with the event that selected the item
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownItem: ForwardRefExoticComponent<
  PropsWithChildren<DropdownItemProps> &
    RefAttributes<ComponentRef<typeof Pressable>>
> = forwardRef<
  ComponentRef<typeof Pressable>,
  PropsWithChildren<DropdownItemProps>
>(
  (
    { children, active = false, disabled = false, onSelect, id, testId, style },
    ref
  ) => {
    const state = useDropdown()
    const { setOpen } = state
    const { mode, theme } = useTrilogyContext()
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text
              style={[
                styles.baseText,
                themedStyles[theme][mode].baseText,
                active && themedStyles[theme][mode].activeText,
                disabled && themedStyles[theme][mode].disabledText,
              ]}
            >
              {child}
            </Text>
          ) : (
            child
          )
        ),
      [active, children, disabled, mode, theme]
    )
    const handlePress = useCallback(
      (event: GestureResponderEvent) => {
        if (!disabled) {
          onSelect?.(event as unknown as ClickEvent)
          setOpen(false, event as unknown as InteractionEvent)
        }
      },
      [disabled, onSelect, setOpen]
    )
    return (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="menuitem"
        accessibilityState={{ selected: active, disabled }}
        disabled={disabled}
        onPress={handlePress}
        style={[
          styles.baseView,
          themedStyles[theme][mode].baseView,
          active && themedStyles[theme][mode].activeView,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {content}
      </Pressable>
    )
  }
)
DropdownItem.displayName = "DropdownItem"
