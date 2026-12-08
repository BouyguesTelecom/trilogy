import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type InputSecurityFixedStyles = { rootView: ViewStyle }

export const styles: InputSecurityFixedStyles = StyleSheet.create({
  rootView: { alignSelf: "stretch", width: "100%" },
})

type InputSecurityStyles = { rootView: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, InputSecurityStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<InputSecurityStyles>({
            rootView: {
              gap: theme.spacings.spacingXs,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, InputSecurityStyles>>
