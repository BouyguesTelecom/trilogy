import { useCallback, useMemo, useRef, type PropsWithChildren } from "react"
import { PortalProvider } from "@gorhom/portal"
import {
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useDropdownPortalProviderStyles } from "./dropdownPortalProvider.styles.native"
import type { DropdownPortalProviderProps } from "./dropdownPortalProvider.types"
import {
  DropdownPortalRegistryContext,
  type DropdownOutsideTouchHandler,
  type DropdownPortalRegistry,
} from "./dropdownPortalProviderContext.native"

/** Hosts dropdown portals and tracks outside touches on the Native application root.
 * @param children {ReactNode} Application subtree
 * @param id {string} Root view identifier
 * @param testId {string} Root view test identifier
 * @param style {StyleProp<ViewStyle>} Native root view style
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Native
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export function DropdownPortalProvider({
  children,
  id,
  testId,
  style,
}: PropsWithChildren<DropdownPortalProviderProps>): React.JSX.Element {
  const handlers = useRef(new Set<DropdownOutsideTouchHandler>())
  const styles = useDropdownPortalProviderStyles()

  const registerOutsideTouchHandler = useCallback(
    (handler: DropdownOutsideTouchHandler) => {
      handlers.current.add(handler)
      return () => handlers.current.delete(handler)
    },
    []
  )
  const registry = useMemo<DropdownPortalRegistry>(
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
      <DropdownPortalRegistryContext.Provider value={registry}>
        <View
          nativeID={id}
          testID={testId}
          onTouchStartCapture={handleTouchStartCapture}
          style={[styles.root.view, style as StyleProp<ViewStyle>]}
        >
          {children}
        </View>
      </DropdownPortalRegistryContext.Provider>
    </PortalProvider>
  )
}
