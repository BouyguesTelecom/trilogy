import { useEffect, useState, type CSSProperties, type RefObject } from "react"
import { getPortalOrigin } from "@/utils/portalOrigin.web"

export interface AnchorPointOptions {
  /** Distance between the anchor and the floating element, in pixels. Defaults to 4. */
  offset?: number
  /** `start` aligns on the anchor edge, `center` on its middle. Defaults to `start`. */
  align?: "start" | "center"
}

const HIDDEN: CSSProperties = { position: "absolute", visibility: "hidden" }

/**
 * Returns the point, in the coordinates of an `absolute` element in a portal on `document.body`, where a floating element opens on a given side of its anchor. The
 * element's own CSS translates it away from that point (for example `translateY(-100%)` above).
 */
export function useAnchorPoint(
  anchorRef: RefObject<HTMLElement | null>,
  open: boolean,
  placement: string,
  { offset = 4, align = "start" }: AnchorPointOptions = {}
): CSSProperties {
  const [style, setStyle] = useState<CSSProperties>(HIDDEN)

  useEffect(() => {
    if (!open) return

    const update = () => {
      const anchor = anchorRef.current
      if (!anchor) return
      const rect = anchor.getBoundingClientRect()
      const centered = align === "center"
      const middleX = rect.left + rect.width / 2
      const middleY = rect.top + rect.height / 2
      let top: number
      let left: number
      if (placement === "top") {
        top = rect.top - offset
        left = centered ? middleX : rect.left
      } else if (placement === "left") {
        top = centered ? middleY : rect.top
        left = rect.left - offset
      } else if (placement === "right") {
        top = centered ? middleY : rect.top
        left = rect.right + offset
      } else {
        top = rect.bottom + offset
        left = centered ? middleX : rect.left
      }
      const origin = getPortalOrigin()
      top -= origin.top
      left -= origin.left
      setStyle((previous) =>
        previous.visibility === "visible" &&
        previous.top === top &&
        previous.left === left
          ? previous
          : { position: "absolute", top, left, visibility: "visible" }
      )
    }

    update()
    window.addEventListener("resize", update)
    window.addEventListener("scroll", update, true)
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(update)
    if (anchorRef.current) resizeObserver?.observe(anchorRef.current)

    return () => {
      window.removeEventListener("resize", update)
      window.removeEventListener("scroll", update, true)
      resizeObserver?.disconnect()
    }
  }, [align, anchorRef, offset, open, placement])

  return open ? style : HIDDEN
}
