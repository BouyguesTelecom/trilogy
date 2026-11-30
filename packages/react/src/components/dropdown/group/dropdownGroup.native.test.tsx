import { render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { DropdownGroup } from "./dropdownGroup.native"

it("renders its children and common props", async () => {
  await render(
    <DropdownGroup id="group" testId="group" style={{ opacity: 0.5 }}>
      <Text>Content</Text>
    </DropdownGroup>
  )
  expect(screen.getByTestId("group").props.nativeID).toBe("group")
  expect(screen.getByTestId("group")).toHaveStyle({ opacity: 0.5 })
  expect(screen.getByText("Content")).toBeTruthy()
})
