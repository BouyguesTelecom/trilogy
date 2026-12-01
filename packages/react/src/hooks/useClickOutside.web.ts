import { useEffect, type RefObject } from "react"

/** Calls the handler when a pointer press happens outside the referenced element. */
export function useClickOutside(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  onClickOutside: (event: PointerEvent) => void
): void {
  useEffect(() => {
    if (!active) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (!target || ref.current?.contains(target as Node)) return
      onClickOutside(event)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [active, onClickOutside, ref])
}
