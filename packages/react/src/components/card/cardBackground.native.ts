import type { BackgroundColors } from "@/interfaces/backgroundColors"
import { getConsumerTheme } from "@/utils/getConsumerTheme.native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

export function useCardBackground(
  background: BackgroundColors | `${BackgroundColors}` | undefined
): string | undefined {
  const { mode, theme } = useTrilogyContext()
  const colors = getConsumerTheme(theme).colors
  if (!background) return undefined
  const key =
    background === "background"
      ? "background"
      : `background${background
          .split("-")
          .map((part) => part[0].toUpperCase() + part.slice(1))
          .join("")}`
  return colors[mode][key as keyof typeof colors.light]
}
