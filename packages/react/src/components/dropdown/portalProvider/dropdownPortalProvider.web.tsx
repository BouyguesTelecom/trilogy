import type { PropsWithChildren } from "react"

import type { DropdownPortalProviderProps } from "./dropdownPortalProvider.types"

/** No-op on Web; Native applications use this component to host dropdown portals.
 * @param children {ReactNode} Application subtree
 * @param id {string} Root view identifier
 * @param testId {string} Root view test identifier
 * @param style {CSSProperties} Ignored on Web
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Web
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export function DropdownPortalProvider({
  children,
}: PropsWithChildren<DropdownPortalProviderProps>): React.JSX.Element {
  return <>{children}</>
}
