import { fireEvent, screen } from "@testing-library/react-native"
import { Pressable, Text } from "react-native"

import { renderDropdownNative as render } from "../../../../tests/renderDropdownNative"
import { Dropdown } from "../dropdown.native"
import { DropdownTrigger } from "./dropdownTrigger.native"

it("clones a child element and toggles expanded state", async () => {
  await render(
    <Dropdown>
      <DropdownTrigger>
        <Pressable nativeID="trigger" testID="trigger" style={{ opacity: 0.5 }}>
          <Text>Actions</Text>
        </Pressable>
      </DropdownTrigger>
    </Dropdown>
  )
  expect(screen.getByTestId("trigger").props.nativeID).toBe("trigger")
  expect(screen.getByTestId("trigger")).toHaveStyle({ opacity: 0.5 })
  await fireEvent.press(screen.getByTestId("trigger"))
  expect(screen.getByRole("button", { expanded: true })).toBeTruthy()
})
