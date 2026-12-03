import { useCallback, useMemo, useRef, type PropsWithChildren } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { PortalProvider } from "@gorhom/portal"
import {
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useOverlayPortalProviderStyles } from "./overlayPortalProvider.styles.native"
import type { OverlayPortalProviderProps } from "./overlayPortalProvider.types"
import {
  OverlayPortalRegistryContext,
  type OverlayOutsideTouchHandler,
  type OverlayPortalRegistry,
} from "./overlayPortalProviderContext.native"

/** Hosts overlay portals (Dropdown, Popover, ...) and tracks outside touches on the Native application root.
 * @param children {ReactNode} Application subtree
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Not applied: the provider renders no element on Web
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param id {string} Root view identifier
 * @param testId {string} Root view test identifier
 * @param style {StyleProp<ViewStyle>} Native root view style
 */
export function OverlayPortalProvider({
  children,
  id,
  testId,
  style,
}: PropsWithChildren<OverlayPortalProviderProps>): React.JSX.Element {
  const handlers = useRef(new Set<OverlayOutsideTouchHandler>())
  const styles = useOverlayPortalProviderStyles()

  const registerOutsideTouchHandler = useCallback(
    (handler: OverlayOutsideTouchHandler) => {
      handlers.current.add(handler)
      return () => handlers.current.delete(handler)
    },
    []
  )
  const registry = useMemo<OverlayPortalRegistry>(
    () => ({ registerOutsideTouchHandler }),
    [registerOutsideTouchHandler]
  )
  const handleTouchStartCapture = useCallback(
    (event: GestureResponderEvent) => {
      const { pageX, pageY } = event.nativeEvent
      const touch = {
        pageX,
        pageY,
        event: event as unknown as InteractionEvent,
      }
      for (const handler of handlers.current) handler(touch)
    },
    []
  )

  return (
    <PortalProvider>
      <OverlayPortalRegistryContext.Provider value={registry}>
        <View
          nativeID={id}
          testID={testId}
          onTouchStartCapture={handleTouchStartCapture}
          style={[styles.root.view, style as StyleProp<ViewStyle>]}
        >
          {children}
        </View>
      </OverlayPortalRegistryContext.Provider>
    </PortalProvider>
  )
}
