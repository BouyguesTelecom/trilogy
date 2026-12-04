import {
  forwardRef,
  useCallback,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { InputGroupContext, type InputGroupState } from "../inputGroupContext"
import { useInputGroupStyles } from "./inputGroup.styles.native"
import type { InputGroupProps } from "./inputGroup.types"

export type InputGroupNativeRef = ComponentRef<typeof View>
/**
 * InputGroup lays out one Input with leading or trailing InputGroupAddOn children.
 * @param children {ReactNode} Input and optional add-ons
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputGroup: ForwardRefExoticComponent<
  PropsWithChildren<InputGroupProps> & RefAttributes<InputGroupNativeRef>
> = forwardRef<InputGroupNativeRef, PropsWithChildren<InputGroupProps>>(
  ({ children, id, testId, style }, ref) => {
    const styles = useInputGroupStyles()
    const [state, setState] = useState<InputGroupState>({
      focused: false,
      disabled: false,
    })
    const updateState = useCallback(
      (next: InputGroupState) =>
        setState((previous) =>
          previous.focused === next.focused &&
          previous.disabled === next.disabled &&
          previous.status === next.status
            ? previous
            : next
        ),
      []
    )
    const context = useMemo(() => ({ setState: updateState }), [updateState])
    const rootStyle = useMemo(
      () => [
        styles.root.base,
        state.focused && styles.root.focused,
        state.status && styles.root[state.status],
        state.disabled && styles.root.disabled,
        style as StyleProp<ViewStyle>,
      ],
      [styles, state, style]
    )
    return (
      <InputGroupContext.Provider value={context}>
        <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
          {children}
        </View>
      </InputGroupContext.Provider>
    )
  }
)
InputGroup.displayName = "InputGroup"
