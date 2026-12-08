import { StyleSheet, type ViewStyle } from "react-native"

type DropdownFixedStyles = { root: ViewStyle }

export const styles: DropdownFixedStyles = StyleSheet.create({
  root: { alignSelf: "flex-start", position: "relative", zIndex: 1 },
})
