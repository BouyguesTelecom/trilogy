import {
  Children,
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { useModalBodyStyles } from "./modalBody.styles.native"
import type { ModalBodyProps } from "./modalBody.types"

export const ModalBody: ForwardRefExoticComponent<
  PropsWithChildren<ModalBodyProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<ModalBodyProps>>(
  ({ children, id, testId, style }, ref) => {
    const styles = useModalBodyStyles()
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text>{child}</Text>
          ) : (
            child
          )
        ),
      [children]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[styles.base.view, style as StyleProp<ViewStyle>]}
      >
        {content}
      </View>
    )
  }
)
ModalBody.displayName = "ModalBody"
