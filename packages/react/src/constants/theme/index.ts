import themes from "./theme"

export { themes }
export type { ThemeIcon } from "./themeIcon"
export const theme: typeof themes.default = themes.default

type WidenThemeValues<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly unknown[]
        ? { [K in keyof T]: WidenThemeValues<T[K]> }
        : T extends (...args: never[]) => unknown
          ? T
          : T extends object
            ? { -readonly [K in keyof T]: WidenThemeValues<T[K]> }
            : T

export type TrilogyTheme = WidenThemeValues<typeof theme>
export type TrilogyThemeMode = keyof TrilogyTheme["colors"]
export type ActiveTrilogyTheme = Omit<TrilogyTheme, "colors"> & {
  colors: TrilogyTheme["colors"][TrilogyThemeMode]
}
