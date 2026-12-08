import { StyleSheet, type TextStyle } from "react-native"

type DrawerTitleFixedStyles = { text: TextStyle }

export const styles: DrawerTitleFixedStyles = StyleSheet.create({
  text: { flexGrow: 1, maxWidth: "100%" },
})
