import { screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { renderDropdownNative as render } from "../../../../tests/renderDropdownNative"
import { Dropdown } from "../dropdown.native"
import { DropdownMenu } from "./dropdownMenu.native"

it("shows content and forwards common props when open", async () => {
  await render(
    <Dropdown defaultOpen>
      <DropdownMenu id="menu" testId="menu" style={{ opacity: 0.5 }}>
        <Text>Content</Text>
      </DropdownMenu>
    </Dropdown>
  )
  expect(screen.getByTestId("menu").props.nativeID).toBe("menu")
  expect(screen.getByTestId("menu")).toHaveStyle({ opacity: 0.5 })
  expect(screen.getByText("Content")).toBeTruthy()
})
