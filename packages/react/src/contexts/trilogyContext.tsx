import {
  createContext,
  useMemo,
  type Context,
  type ReactElement,
  type ReactNode,
} from "react"
import type { TrilogyThemeMode } from "@/constants/theme"

import versionJSON from "../../version.json"

/** Values shared by the Web and Native Trilogy context. */
export interface TrilogyContextValue {
  /** Enables build-version suffixes on Web CSS class names. */
  mangled: boolean
  /** Build-version suffix appended to Web CSS class names when `mangled` is enabled. */
  hash: string
  /** Name of the active precomputed theme. */
  theme: string
  /** Active color mode. Native components currently use `light` or `dark`. */
  mode: TrilogyThemeMode
}

export const trilogyContext: Context<TrilogyContextValue> =
  createContext<TrilogyContextValue>({
    mangled: false,
    hash: versionJSON.HASH_CLASS,
    theme: "default",
    mode: "light",
  })

/** Provides shared configuration for Web class hashing and Native theme selection.
 * @param children {ReactNode} Application subtree
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param mangled {boolean} Appends the build hash to CSS classes; useful when multiple Trilogy versions share a page
 * @param hash {string} Class suffix, defaulting to the current Trilogy build hash
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param theme {string} Name of the precomputed theme; defaults to `default`
 * @param mode {TrilogyThemeMode} Theme color mode: `light` or `dark`; defaults to `light`
 */
export function TrilogyContextProvider({
  children,
  mangled = false,
  hash = versionJSON.HASH_CLASS,
  theme = "default",
  mode = "light",
}: {
  children: ReactNode
  /** Enables Web class-name suffixing for pages rendering multiple Trilogy versions. */
  mangled?: boolean
  /** Web class-name suffix, normally the Trilogy build hash. */
  hash?: string
  /** Selects a named precomputed theme. Defaults to `default`. */
  theme?: string
  /** Selects the Native color mode. Defaults to `light`. */
  mode?: TrilogyThemeMode
}): ReactElement {
  const value = useMemo(
    () => ({ mangled, hash, theme, mode }),
    [mangled, hash, theme, mode]
  )

  return (
    <trilogyContext.Provider value={value}>{children}</trilogyContext.Provider>
  )
}
