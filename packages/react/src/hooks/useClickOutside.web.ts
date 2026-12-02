import { useEffect, type RefObject } from "react"

/** Calls the handler when a pointer press happens outside every referenced element (a portal content counts as inside). */
export function useClickOutside(
  refs: RefObject<HTMLElement | null> | RefObject<HTMLElement | null>[],
  active: boolean,
  onClickOutside: (event: PointerEvent) => void
): void {
  useEffect(() => {
    if (!active) return
    const list = Array.isArray(refs) ? refs : [refs]

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (!target) return
      if (list.some((ref) => ref.current?.contains(target as Node))) return
      onClickOutside(event)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [active, onClickOutside, refs])
}
