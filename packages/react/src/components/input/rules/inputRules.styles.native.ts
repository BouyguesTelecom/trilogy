import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type InputRulesFixedStyles = { rootView: ViewStyle }

export const styles: InputRulesFixedStyles = StyleSheet.create({
  rootView: {
    alignSelf: "stretch",
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
  },
})

type InputRulesStyles = { rootView: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, InputRulesStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<InputRulesStyles>({
            rootView: {
              rowGap: theme.spacings.spacingXxs,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, InputRulesStyles>>
