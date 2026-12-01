import { useEffect } from "react"

let activeLocks = 0
let previousBodyOverflow = ""

/** Locks document scrolling while active and restores its previous inline value. */
export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return

    if (activeLocks === 0) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
    }
    activeLocks += 1

    return () => {
      activeLocks -= 1
      if (activeLocks === 0) {
        document.body.style.overflow = previousBodyOverflow
        previousBodyOverflow = ""
      }
    }
  }, [active])
}
