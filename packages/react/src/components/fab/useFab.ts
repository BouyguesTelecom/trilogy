import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { FabProps } from "./fab.types"

type UseFabOptions = Pick<
  FabProps,
  "extended" | "defaultExtended" | "onExtendedChange" | "delay" | "timeout"
>

interface FabState {
  extended: boolean
  /** Expands after `delay`; the event is reported only when there is no delay. */
  expand: (event?: InteractionEvent) => void
  /** Expands now, whatever `delay`. */
  expandNow: (event?: InteractionEvent) => void
  /** Cancels a pending expansion and collapses. */
  collapse: (event?: InteractionEvent) => void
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
    (next: boolean, event?: InteractionEvent) => {
      if (extended === undefined) setUncontrolled(next)
      if (next !== visible) onExtendedChange?.(next, event)
    },
    [extended, onExtendedChange, visible]
  )
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cancel = useCallback(() => {
    if (pending.current) clearTimeout(pending.current)
    pending.current = null
  }, [])
  const expandNow = useCallback(
    (event?: InteractionEvent) => {
      cancel()
      setExtended(true, event)
    },
    [cancel, setExtended]
  )
  const expand = useCallback(
    (event?: InteractionEvent) => {
      if (!delay) return expandNow(event)
      cancel()
      pending.current = setTimeout(() => {
        pending.current = null
        setExtended(true)
      }, delay)
    },
    [cancel, delay, expandNow, setExtended]
  )
  const collapse = useCallback(
    (event?: InteractionEvent) => {
      cancel()
      setExtended(false, event)
    },
    [cancel, setExtended]
  )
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
