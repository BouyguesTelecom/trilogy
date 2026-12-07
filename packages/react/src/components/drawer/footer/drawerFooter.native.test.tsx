import { render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { DrawerFooter } from "./drawerFooter.native"

it("keeps the footer at the bottom and preserves consumer styles", async () => {
  await render(
    <DrawerFooter testId="footer" style={{ opacity: 0.5 }}>
      <Text>Close</Text>
    </DrawerFooter>
  )
  expect(screen.getByTestId("footer")).toHaveStyle({
    marginTop: "auto",
    flexShrink: 0,
    opacity: 0.5,
  })
  expect(screen.getByText("Close")).toBeTruthy()
})
