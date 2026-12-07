import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { BackHandler, View, type StyleProp, type ViewStyle } from "react-native"

import type { ModalProps } from "./modal.types"
import {
  ModalNativeContext,
  type ModalNativeState,
} from "./modalContext.native"

/** Modal container.
 * @param children {ReactNode} Trigger and content
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility
 * @param onChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request; event is undefined for Native hardware back
 * @param onClose {(event?: InteractionEvent) => void} Close request; event is undefined for Native hardware back
 * @param unClosable {boolean} Prevents backdrop dismissal only; defaults to false
 * @param id {string} Native identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Modal: ForwardRefExoticComponent<
  PropsWithChildren<ModalProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<ModalProps>>(
  (
    {
      children,
      id,
      testId,
      style,
      open,
      defaultOpen = false,
      onChange,
      onClose,
      unClosable,
    },
    ref
  ) => {
    const [uncontrolled, setUncontrolled] = useState(defaultOpen)
    const visible = open ?? uncontrolled
    const contentId = useId()
    const triggerRef = useRef<ComponentRef<typeof View> | null>(null)
    const setOpen = useCallback(
      (next: boolean, event?: InteractionEvent) => {
        if (open === undefined) setUncontrolled(next)
        if (next !== visible) {
          onChange?.(next, event)
          if (!next) onClose?.(event)
        }
      },
      [open, visible, onChange, onClose]
    )
    useEffect(() => {
      if (!visible) return
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          setOpen(false)
          return true
        }
      )
      return () => subscription.remove()
    }, [visible, setOpen])
    const state = useMemo<ModalNativeState>(
      () => ({ open: visible, unClosable, contentId, setOpen, triggerRef }),
      [visible, unClosable, contentId, setOpen]
    )
    return (
      <ModalNativeContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          style={style as StyleProp<ViewStyle>}
        >
          {children}
        </View>
      </ModalNativeContext.Provider>
    )
  }
)
Modal.displayName = "Modal"
