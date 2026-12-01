import {
  useLayoutEffect,
  useState,
  type CSSProperties,
  type RefObject,
} from "react"

export interface AnchoredPositionOptions {
  /** Minimum distance from viewport edges, in pixels. Defaults to 10. */
  gutter?: number
  /** Distance between anchor and floating element, in pixels. Defaults to 0. */
  offset?: number
}

export interface AnchoredPosition {
  style: CSSProperties
  placement: "above" | "below" | null
}

/** Keeps a floating element visible in the viewport relative to its anchor. */
export function useAnchoredPosition(
  anchorRef: RefObject<HTMLElement | null>,
  floatingRef: RefObject<HTMLElement | null>,
  open: boolean,
  { gutter = 10, offset = 0 }: AnchoredPositionOptions = {}
): AnchoredPosition {
  const [position, setPosition] = useState<AnchoredPosition>({
    style: { position: "absolute", visibility: "hidden" },
    placement: null,
  })

  useLayoutEffect(() => {
    if (!open) return

    const updatePosition = () => {
      const anchor = anchorRef.current
      const floating = floatingRef.current
      if (!floating) return

      const anchorRect = anchor?.getBoundingClientRect() ?? {
        top: gutter,
        bottom: gutter,
        left: gutter,
        right: gutter,
      }
      const floatingRect = floating.getBoundingClientRect()
      const viewportWidth =
        document.documentElement.clientWidth || window.innerWidth
      const viewportHeight = window.innerHeight
      const availableWidth = Math.max(0, viewportWidth - gutter * 2)
      const menuWidth = Math.min(
        Math.max(floatingRect.width, floating.scrollWidth),
        availableWidth
      )
      const naturalHeight = Math.max(floatingRect.height, floating.scrollHeight)
      const spaceBelow = Math.max(
        0,
        viewportHeight - anchorRect.bottom - offset - gutter
      )
      const spaceAbove = Math.max(0, anchorRect.top - offset - gutter)
      const opensAbove = naturalHeight > spaceBelow && spaceAbove > spaceBelow
      const maxHeight = opensAbove ? spaceAbove : spaceBelow
      const renderedHeight = Math.min(naturalHeight, maxHeight)
      const top = opensAbove
        ? Math.max(gutter, anchorRect.top - offset - renderedHeight)
        : Math.min(viewportHeight - gutter, anchorRect.bottom + offset)
      const maxLeft = Math.max(gutter, viewportWidth - menuWidth - gutter)
      const viewportLeft =
        anchorRect.left + menuWidth > viewportWidth - gutter
          ? Math.max(gutter, Math.min(anchorRect.right - menuWidth, maxLeft))
          : Math.max(gutter, anchorRect.left)
      const containingBlock =
        (floating.offsetParent as HTMLElement | null) ?? floating.parentElement
      const containingRect = containingBlock?.getBoundingClientRect() ?? {
        top: 0,
        left: 0,
      }
      const absoluteTop =
        top -
        containingRect.top -
        (containingBlock?.clientTop ?? 0) +
        (containingBlock?.scrollTop ?? 0)
      const absoluteLeft =
        viewportLeft -
        containingRect.left -
        (containingBlock?.clientLeft ?? 0) +
        (containingBlock?.scrollLeft ?? 0)

      setPosition({
        placement: opensAbove ? "above" : "below",
        style: {
          position: "absolute",
          top: absoluteTop,
          left: absoluteLeft,
          width: menuWidth,
          maxHeight,
          overflowY: naturalHeight > maxHeight ? "auto" : undefined,
          visibility: "visible",
        },
      })
    }

    updatePosition()
    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition, true)

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(updatePosition)
    if (anchorRef.current) resizeObserver?.observe(anchorRef.current)
    if (floatingRef.current) resizeObserver?.observe(floatingRef.current)

    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition, true)
      resizeObserver?.disconnect()
    }
  }, [anchorRef, floatingRef, gutter, offset, open])

  return open
    ? position
    : {
        style: { position: "absolute", visibility: "hidden" },
        placement: null,
      }
}
