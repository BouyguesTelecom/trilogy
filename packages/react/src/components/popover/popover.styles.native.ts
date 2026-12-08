import { StyleSheet, type ViewStyle } from "react-native"

type PopoverFixedStyles = { root: ViewStyle }

export const styles: PopoverFixedStyles = StyleSheet.create({
  root: { alignSelf: "flex-start", position: "relative", zIndex: 1 },
})
