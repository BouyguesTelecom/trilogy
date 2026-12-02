import {
  useSyncExternalStore,
  type ReactNode,
  type ReactPortal,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"

const subscribe = () => () => {}
const getBody = (): HTMLElement => document.body
const getServerBody = (): null => null

/**
 * Renders floating content in `document.body` so no clipped or transformed parent can cut it. The
 * theme of the anchor is forwarded, as `[data-theme]` may be set on a wrapper rather than on the root.
 */
export function OverlayPortal({
  anchor,
  children,
}: {
  anchor?: RefObject<HTMLElement | null>
  children: ReactNode
}): ReactPortal | null {
  const body = useSyncExternalStore(subscribe, getBody, getServerBody)
  if (!body) return null
  const theme =
    anchor?.current?.closest("[data-theme]")?.getAttribute("data-theme") ??
    undefined
  return createPortal(
    <div data-theme={theme} style={{ display: "contents" }}>
      {children}
    </div>,
    body
  )
}
