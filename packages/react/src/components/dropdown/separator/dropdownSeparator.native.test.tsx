import { render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { DropdownSeparator } from "./dropdownSeparator.native"

it("renders a themed divider and forwards common props", async () => {
  await render(
    <DropdownSeparator id="divider" testId="divider" style={{ opacity: 0.5 }} />
  )
  expect(screen.getByTestId("divider").props.nativeID).toBe("divider")
  expect(screen.getByTestId("divider")).toHaveStyle({
    opacity: 0.5,
    height: theme.borderWidths.borderWidthSm,
  })
})
