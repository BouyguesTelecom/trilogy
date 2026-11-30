import { useEffect, useState } from "react"

import { CountdownFormat } from "./countdown.types"

const units: Record<string, { milliseconds: number; label: string }> = {
  dd: { milliseconds: 86_400_000, label: "J" },
  hh: { milliseconds: 3_600_000, label: "H" },
  mm: { milliseconds: 60_000, label: "M" },
  ss: { milliseconds: 1_000, label: "S" },
}

export function formatCountdown(
  deadline: number,
  now: number,
  format: CountdownFormat | `${CountdownFormat}`
): Array<{ value: string; label: string }> {
  const parts = format.split("-")
  const smallest = units[parts[parts.length - 1]].milliseconds
  const remaining = Number.isFinite(deadline) ? Math.max(0, deadline - now) : 0
  let rounded = Math.ceil(remaining / smallest) * smallest
  return parts.map((part) => {
    const unit = units[part]
    const value = Math.floor(rounded / unit.milliseconds)
    rounded %= unit.milliseconds
    return { value: String(value).padStart(2, "0"), label: unit.label }
  })
}

export function useCountdown(
  deadline: Date,
  format: CountdownFormat | `${CountdownFormat}`
): Array<{ value: string; label: string }> {
  const target = deadline.getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined
    const update = () => {
      const current = Date.now()
      setNow(current)
      if ((!Number.isFinite(target) || current >= target) && timer)
        clearInterval(timer)
    }
    update()
    if (Number.isFinite(target) && Date.now() < target)
      timer = setInterval(update, 1000)
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [target])
  return formatCountdown(target, now, format)
}
