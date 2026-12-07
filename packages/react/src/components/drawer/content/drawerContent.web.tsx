import {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"
import { OverlayPortal } from "@/utils/overlayPortal.web"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useDrawer } from "../drawerContext.web"
import type { DrawerContentProps } from "./drawerContent.types"

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
const EXIT_DURATION = 250

function isScrollableTarget(target: HTMLElement, panel: HTMLElement): boolean {
  let element: HTMLElement | null = target
  while (element && element !== panel) {
    const { overflowX, overflowY } = window.getComputedStyle(element)
    if (
      (/(auto|scroll)/.test(overflowY) &&
        element.scrollHeight > element.clientHeight) ||
      (/(auto|scroll)/.test(overflowX) &&
        element.scrollWidth > element.clientWidth)
    )
      return true
    element = element.parentElement
  }
  return false
}

/** DrawerContent renders the drawer panel and backdrop.
 * @param children {ReactNode} Drawer content
 * @param id {string} Panel identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DrawerContent: ForwardRefExoticComponent<
  PropsWithChildren<DrawerContentProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DrawerContentProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const state = useDrawer()
    const node = useRef<HTMLDivElement | null>(null)
    const wasOpen = useRef(state.open)
    const snapWasOpen = useRef(false)
    const [present, setPresent] = useState(state.open)
    const [snap, setSnap] = useState<number | undefined>()
    const [drag, setDrag] = useState<number | null>(null)
    const [hasDragged, setHasDragged] = useState(false)
    const [closingSize, setClosingSize] = useState<number | undefined>()
    const [closingOffset, setClosingOffset] = useState(0)
    const start = useRef<{
      coordinate: number
      pointerId: number
      initialSize: number
      viewportSize: number
    } | null>(null)
    const validPoints = state.snapPoints.filter(
      (point) => Number.isFinite(point) && point > 0 && point <= 1
    )
    const initialSnap = validPoints[0]
    const points = [...validPoints].sort((a, b) => a - b)
    const vertical = state.side === "bottom" || state.side === "top"
    const verticalRef = useRef(vertical)
    const sign = state.side === "bottom" || state.side === "right" ? 1 : -1
    const opening = state.open && !snapWasOpen.current
    const effectiveSnap =
      !opening && snap !== undefined && points.includes(snap)
        ? snap
        : initialSnap
    const dragExtent =
      start.current && drag !== null
        ? Math.max(
            0,
            Math.min(
              start.current.viewportSize,
              start.current.initialSize - drag * sign
            )
          )
        : undefined
    const minimumSize =
      start.current && points.length
        ? points[0] * start.current.viewportSize
        : 0
    const draggedSize =
      start.current && drag !== null && effectiveSnap
        ? Math.max(minimumSize, dragExtent ?? 0)
        : undefined
    const dragOffset =
      draggedSize !== undefined && dragExtent !== undefined
        ? (draggedSize - dragExtent) * sign
        : drag !== null && !effectiveSnap
          ? Math.max(0, drag * sign) * sign
          : 0
    const classes = useHashClass(
      clsx("drawer-content", `drawer-content--${state.side}`, className)
    )
    const overlayClass = useHashClass("drawer-overlay")
    const backdropClass = useHashClass("drawer-backdrop")
    const setNode = useCallback(
      (element: HTMLDivElement | null) => {
        node.current = element
        state.contentRef.current = element
        if (typeof ref === "function") ref(element)
        else if (ref) ref.current = element
      },
      [ref, state.contentRef]
    )
    useLayoutEffect(() => {
      if (state.open && !snapWasOpen.current) {
        setSnap(undefined)
        setDrag(null)
        setHasDragged(false)
        setClosingSize(undefined)
        setClosingOffset(0)
        start.current = null
      }
      snapWasOpen.current = state.open
    }, [state.open])
    useLayoutEffect(() => {
      verticalRef.current = vertical
    }, [vertical])
    useLayoutEffect(() => {
      if (!state.open) return
      return () => {
        const element = node.current
        const isVertical = verticalRef.current
        if (!element || !element.style[isVertical ? "height" : "width"]) return
        const rect = element.getBoundingClientRect()
        const size = isVertical ? rect.height : rect.width
        if (size > 0) setClosingSize((previous) => previous ?? size)
      }
    }, [state.open])
    useEffect(() => {
      if (!state.draggable) {
        start.current = null
        setDrag(null)
      }
    }, [state.draggable])
    useEffect(() => {
      if (state.open) {
        setPresent(true)
        setHasDragged(false)
        setClosingSize(undefined)
        setClosingOffset(0)
        return
      }
      if (!present) return
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        setPresent(false)
        return
      }
      const timer = window.setTimeout(() => setPresent(false), EXIT_DURATION)
      return () => window.clearTimeout(timer)
    }, [state.open, present])
    useEffect(() => {
      if (!state.open) {
        if (wasOpen.current) state.triggerRef.current?.focus()
        wasOpen.current = false
        return
      }
      wasOpen.current = true
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      node.current?.focus({ preventScroll: true })
      return () => {
        document.body.style.overflow = previousOverflow
      }
    }, [state.open, state.triggerRef])
    if (!state.open && !present) return null
    return (
      <OverlayPortal>
        <div
          className={overlayClass}
          data-state={state.open ? "open" : "closed"}
          aria-hidden={state.open ? undefined : true}
          inert={state.open ? undefined : true}
        >
          <button
            type="button"
            className={backdropClass}
            aria-label="Close drawer"
            aria-hidden={state.unClosable || undefined}
            disabled={state.unClosable}
            tabIndex={-1}
            onClick={(event) => state.setOpen(false, event)}
          />
          <div
            ref={setNode}
            id={id || state.contentId}
            data-testid={testId}
            className={classes}
            style={
              {
                ...(effectiveSnap
                  ? {
                      [vertical ? "height" : "width"]:
                        !state.open && closingSize !== undefined
                          ? `${closingSize}px`
                          : draggedSize !== undefined
                            ? `${draggedSize}px`
                            : `${effectiveSnap * 100}${vertical ? "vh" : "vw"}`,
                      [vertical ? "maxHeight" : "maxWidth"]: "100%",
                    }
                  : {}),
                ...(drag !== null && dragOffset
                  ? {
                      transform: vertical
                        ? `translateY(${dragOffset}px)`
                        : `translateX(${dragOffset}px)`,
                    }
                  : {}),
                ...(!state.open && closingOffset
                  ? {
                      "--drawer-exit-start": vertical
                        ? `translateY(${closingOffset}px)`
                        : `translateX(${closingOffset}px)`,
                    }
                  : {}),
                ...(style as React.CSSProperties),
              } as React.CSSProperties
            }
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            data-draggable={state.draggable ? "true" : "false"}
            data-dragging={drag !== null ? "true" : undefined}
            data-interacted={hasDragged && !opening ? "true" : undefined}
            onPointerDown={(event) => {
              if (
                !state.draggable ||
                event.button !== 0 ||
                isScrollableTarget(
                  event.target as HTMLElement,
                  event.currentTarget
                ) ||
                (event.target as HTMLElement).closest(
                  "button, a, input, textarea, select, [contenteditable=true]"
                )
              )
                return
              start.current = {
                coordinate: vertical ? event.clientY : event.clientX,
                pointerId: event.pointerId,
                initialSize: vertical
                  ? event.currentTarget.getBoundingClientRect().height
                  : event.currentTarget.getBoundingClientRect().width,
                viewportSize: vertical ? window.innerHeight : window.innerWidth,
              }
              setDrag(0)
              setHasDragged(true)
              event.currentTarget.setPointerCapture?.(event.pointerId)
            }}
            onPointerMove={(event) => {
              if (start.current?.pointerId !== event.pointerId) return
              setDrag(
                (vertical ? event.clientY : event.clientX) -
                  start.current.coordinate
              )
            }}
            onPointerUp={(event) => {
              if (start.current?.pointerId !== event.pointerId) return
              const movement =
                ((vertical ? event.clientY : event.clientX) -
                  start.current.coordinate) *
                sign
              const { initialSize, viewportSize } = start.current
              start.current = null
              setDrag(null)
              const dimension = viewportSize
              if (points.length && dimension > 0) {
                const projected = (initialSize - movement) / dimension
                if (projected < points[0] / 2) {
                  const minSize = points[0] * dimension
                  const extent = Math.max(
                    0,
                    Math.min(dimension, initialSize - movement)
                  )
                  setClosingSize(Math.max(minSize, extent))
                  setClosingOffset((minSize - extent) * sign)
                  state.setOpen(false, event)
                  return
                }
                setSnap(
                  points.reduce((best, point) =>
                    Math.abs(point - projected) < Math.abs(best - projected)
                      ? point
                      : best
                  )
                )
              } else if (
                movement >
                (vertical
                  ? event.currentTarget.clientHeight
                  : event.currentTarget.clientWidth) /
                  3
              ) {
                setClosingOffset(Math.max(0, movement) * sign)
                state.setOpen(false, event)
              }
            }}
            onPointerCancel={() => {
              start.current = null
              setDrag(null)
            }}
            onKeyDown={(event) => {
              if (
                state.draggable &&
                points.length &&
                ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
                  event.key
                )
              ) {
                const expand = vertical
                  ? event.key === (sign === 1 ? "ArrowUp" : "ArrowDown")
                  : event.key === (sign === 1 ? "ArrowLeft" : "ArrowRight")
                const relevant = vertical
                  ? event.key === "ArrowUp" || event.key === "ArrowDown"
                  : event.key === "ArrowLeft" || event.key === "ArrowRight"
                if (relevant && event.target === event.currentTarget) {
                  event.preventDefault()
                  setHasDragged(true)
                  const index = points.indexOf(
                    effectiveSnap ?? points[points.length - 1]
                  )
                  setSnap(
                    points[
                      Math.max(
                        0,
                        Math.min(points.length - 1, index + (expand ? 1 : -1))
                      )
                    ]
                  )
                  return
                }
              }
              if (event.key === "Escape") {
                event.preventDefault()
                state.setOpen(false, event)
                return
              }
              if (event.key !== "Tab") return
              const focusables = Array.from(
                node.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
              )
              if (!focusables.length) {
                event.preventDefault()
                node.current?.focus()
                return
              }
              const active = document.activeElement
              const leaving = event.shiftKey
                ? active === focusables[0] || active === node.current
                : active === focusables[focusables.length - 1]
              if (leaving) {
                event.preventDefault()
                focusables[event.shiftKey ? focusables.length - 1 : 0]?.focus()
              }
            }}
          >
            {children}
          </div>
        </div>
      </OverlayPortal>
    )
  }
)
DrawerContent.displayName = "DrawerContent"
