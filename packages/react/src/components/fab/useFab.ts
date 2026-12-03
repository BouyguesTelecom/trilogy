import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import type { FabProps } from "./fab.types"

type UseFabOptions = Pick<
  FabProps,
  "extended" | "defaultExtended" | "onExtendedChange" | "delay" | "timeout"
>

interface FabState {
  extended: boolean
  /** Expands after `delay`. */
  expand: () => void
  /** Expands now, whatever `delay`. */
  expandNow: () => void
  /** Cancels a pending expansion and collapses. */
  collapse: () => void
}

/** Shared controlled/uncontrolled expansion, delay and timeout of Web and Native Fabs. */
export function useFab({
  extended,
  defaultExtended = false,
  onExtendedChange,
  delay,
  timeout,
}: UseFabOptions): FabState {
  const [uncontrolled, setUncontrolled] = useState(defaultExtended)
  const visible = extended ?? uncontrolled
  const setExtended = useCallback(
    (next: boolean) => {
      if (extended === undefined) setUncontrolled(next)
      if (next !== visible) onExtendedChange?.(next)
    },
    [extended, onExtendedChange, visible]
  )
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cancel = useCallback(() => {
    if (pending.current) clearTimeout(pending.current)
    pending.current = null
  }, [])
  const expandNow = useCallback(() => {
    cancel()
    setExtended(true)
  }, [cancel, setExtended])
  const expand = useCallback(() => {
    if (!delay) return expandNow()
    cancel()
    pending.current = setTimeout(() => {
      pending.current = null
      setExtended(true)
    }, delay)
  }, [cancel, delay, expandNow, setExtended])
  const collapse = useCallback(() => {
    cancel()
    setExtended(false)
  }, [cancel, setExtended])
  useEffect(() => cancel, [cancel])

  // The ref keeps the timer stable when onExtendedChange changes on every render.
  const latestSetExtended = useRef(setExtended)
  useEffect(() => {
    latestSetExtended.current = setExtended
  })
  useEffect(() => {
    if (!visible || !timeout) return
    const timer = setTimeout(() => latestSetExtended.current(false), timeout)
    return () => clearTimeout(timer)
  }, [visible, timeout])

  return useMemo(
    () => ({ extended: visible, expand, expandNow, collapse }),
    [visible, expand, expandNow, collapse]
  )
}
