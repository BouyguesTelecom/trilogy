import type { PropsWithChildren } from "react"

import type { OverlayPortalProviderProps } from "./overlayPortalProvider.types"

/** No-op on Web; Native applications use this component to host overlay portals (Dropdown, Popover, ...).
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
}: PropsWithChildren<OverlayPortalProviderProps>): React.JSX.Element {
  return <>{children}</>
}
