import type { JSX } from "react"

export function renderIcon(
  className: string,
  iconClassName: string
): JSX.Element {
  return (
    <span className={className} aria-hidden="true">
      <i aria-hidden="true" className={iconClassName} data-role="icon" />
    </span>
  )
}
