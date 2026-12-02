import type { PropsWithChildren } from "react"

import type { PopoverPortalProviderProps } from "./popoverPortalProvider.types"

/** No-op on Web; Native applications use this component to host popover portals.
 * @param children {ReactNode} Application subtree
 * @param id {string} Root view identifier
 * @param testId {string} Root view test identifier
 * @param style {CSSProperties} Ignored on Web
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Web
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export function PopoverPortalProvider({
  children,
}: PropsWithChildren<PopoverPortalProviderProps>): React.JSX.Element {
  return <>{children}</>
}
