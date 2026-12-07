import {
  forwardRef,
  useCallback,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import {
  AccordionItemContext,
  useAccordionItemState,
} from "../accordionContext"
import { themedStyles } from "./accordionItem.styles.native"
import type { AccordionItemProps } from "./accordionItem.types"

export type AccordionItemNativeRef = ComponentRef<typeof View>

const styles = StyleSheet.create({
  itemView: { flexDirection: "column" },
})

/**
 * AccordionItem Component
 * @param children {ReactNode} Header and expandable body
 * @param open {boolean} Controlled open state
 * @param defaultOpen {boolean} Initial uncontrolled open state; defaults to false
 * @param onClick {(event: ClickEvent) => void} Called with the original press event when the enabled header is pressed
 * @param disabled {boolean} Prevents activation; defaults to false
 * @param testId {string} Test identifier
 * @param id {string} Element identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const AccordionItem: ForwardRefExoticComponent<
  PropsWithChildren<AccordionItemProps> & RefAttributes<AccordionItemNativeRef>
> = forwardRef<AccordionItemNativeRef, PropsWithChildren<AccordionItemProps>>(
  (
    { children, id, testId, style, open, defaultOpen, onClick, disabled },
    ref
  ) => {
    const state = useAccordionItemState({
      open,
      defaultOpen,
      onClick,
      disabled,
    })
    const { mode } = useTrilogyContext()
    const [hovered, setHovered] = useState(false)
    const handlePointerEnter = useCallback(
      (event: { nativeEvent: { pointerType?: string } }) => {
        if (event.nativeEvent.pointerType === "mouse") setHovered(true)
      },
      []
    )
    const handlePointerLeave = useCallback(() => setHovered(false), [])
    return (
      <AccordionItemContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          style={[
            themedStyles.default[mode].itemView,
            styles.itemView,
            hovered && !state.disabled && themedStyles.default[mode].itemHover,
            state.disabled && themedStyles.default[mode].itemDisabled,
            style as StyleProp<ViewStyle>,
          ]}
        >
          {children}
        </View>
      </AccordionItemContext.Provider>
    )
  }
)
AccordionItem.displayName = "AccordionItem"
