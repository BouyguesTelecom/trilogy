import { useCallback, useMemo, useRef, type PropsWithChildren } from "react"
import { PortalProvider } from "@gorhom/portal"
import {
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { usePopoverPortalProviderStyles } from "./popoverPortalProvider.styles.native"
import type { PopoverPortalProviderProps } from "./popoverPortalProvider.types"
import {
  PopoverPortalRegistryContext,
  type PopoverOutsideTouchHandler,
  type PopoverPortalRegistry,
} from "./popoverPortalProviderContext.native"

/** Hosts popover portals and tracks outside touches on the Native application root.
 * @param children {ReactNode} Application subtree
 * @param id {string} Root view identifier
 * @param testId {string} Root view test identifier
 * @param style {StyleProp<ViewStyle>} Native root view style
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Native
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export function PopoverPortalProvider({
  children,
  id,
  testId,
  style,
}: PropsWithChildren<PopoverPortalProviderProps>): React.JSX.Element {
  const handlers = useRef(new Set<PopoverOutsideTouchHandler>())
  const styles = usePopoverPortalProviderStyles()

  const registerOutsideTouchHandler = useCallback(
    (handler: PopoverOutsideTouchHandler) => {
      handlers.current.add(handler)
      return () => handlers.current.delete(handler)
    },
    []
  )
  const registry = useMemo<PopoverPortalRegistry>(
    () => ({ registerOutsideTouchHandler }),
    [registerOutsideTouchHandler]
  )
  const handleTouchStartCapture = useCallback(
    (event: GestureResponderEvent) => {
      const { pageX, pageY } = event.nativeEvent
      for (const handler of handlers.current) handler({ pageX, pageY })
    },
    []
  )

  return (
    <PortalProvider>
      <PopoverPortalRegistryContext.Provider value={registry}>
        <View
          nativeID={id}
          testID={testId}
          onTouchStartCapture={handleTouchStartCapture}
          style={[styles.root.view, style as StyleProp<ViewStyle>]}
        >
          {children}
        </View>
      </PopoverPortalRegistryContext.Provider>
    </PortalProvider>
  )
}
