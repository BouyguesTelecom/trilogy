import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { StyleSheet, Text, View } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useTooltip } from "../tooltipContext"
import { useTooltipNativeAnchor } from "../tooltipNativeAnchorContext.native"
import { themedStyles } from "./tooltipTrigger.styles.native"
import type { TooltipTriggerProps } from "./tooltipTrigger.types"

const LONG_PRESS_DELAY = 500

const styles = StyleSheet.create({ view: { alignSelf: "flex-start" } })

/** TooltipTrigger wraps the element the tooltip describes; a long press on it opens the content.
 * @param children {ReactNode} Text, or a single element the tooltip describes
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TooltipTrigger: ForwardRefExoticComponent<
  TooltipTriggerProps & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, TooltipTriggerProps>(
  ({ children }, ref) => {
    const { setOpen, delay } = useTooltip()
    const { triggerRef } = useTooltipNativeAnchor()
    const { mode } = useTrilogyContext()
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

    const cancel = useCallback(() => {
      if (timer.current) clearTimeout(timer.current)
      timer.current = null
    }, [])
    const start = useCallback(() => {
      cancel()
      timer.current = setTimeout(() => {
        timer.current = null
        setOpen(true)
      }, delay ?? LONG_PRESS_DELAY)
    }, [cancel, delay, setOpen])

    useEffect(() => cancel, [cancel])

    const setRef = useCallback(
      (node: ComponentRef<typeof View> | null) => {
        triggerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref, triggerRef]
    )

    const isText = typeof children === "string" || typeof children === "number"

    return (
      <View
        ref={setRef}
        collapsable={false}
        onTouchStart={start}
        onTouchEnd={cancel}
        onTouchCancel={cancel}
        style={styles.view}
      >
        {isText ? (
          <Text style={themedStyles.default[mode].text}>{children}</Text>
        ) : (
          children
        )}
      </View>
    )
  }
)
TooltipTrigger.displayName = "TooltipTrigger"
