import { StyleSheet, type TextStyle } from "react-native"

type ModalTitleFixedStyles = { text: TextStyle }

export const styles: ModalTitleFixedStyles = StyleSheet.create({
  text: { flexShrink: 1 },
})
