import { StyleSheet, type ViewStyle } from "react-native"

type ButtonListNativeStyles = Record<string, ViewStyle>

export const styles: ButtonListNativeStyles =
  StyleSheet.create<ButtonListNativeStyles>({
    aligncenter: { alignItems: "center" },
    "alignflex-start": { alignItems: "flex-start" },
    "alignflex-end": { alignItems: "flex-end" },
    alignstretch: { alignItems: "stretch" },
    justifycenter: { justifyContent: "center" },
    "justifyflex-start": { justifyContent: "flex-start" },
    "justifyflex-end": { justifyContent: "flex-end" },
    "justifyspace-between": { justifyContent: "space-between" },
    "justifyspace-around": { justifyContent: "space-around" },
    orientationhorizontal: { flexDirection: "row" },
    orientationvertical: { flexDirection: "column" },
    wrapwrap: { flexWrap: "wrap" },
    wrapnowrap: { flexWrap: "nowrap" },
  })
