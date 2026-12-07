import { render, screen } from "@testing-library/react-native"
import { StyleSheet, Text } from "react-native"

import { theme } from "../../../constants/theme"
import { ModalFooter } from "./modalFooter.native"

it("lays out actions with themed padding and allows overrides", async () => {
  await render(
    <ModalFooter testId="footer" style={{ opacity: 0.5 }}>
      <Text>Close</Text>
    </ModalFooter>
  )
  expect(screen.getByTestId("footer")).toHaveStyle({
    padding: theme.spacings.spacingMd,
    gap: theme.spacings.spacingMd,
    opacity: 0.5,
  })
  expect(
    StyleSheet.flatten(screen.getByTestId("footer").props.style)
  ).not.toHaveProperty("flexDirection")
  expect(
    StyleSheet.flatten(screen.getByTestId("footer").props.style)
  ).not.toHaveProperty("justifyContent")
})
