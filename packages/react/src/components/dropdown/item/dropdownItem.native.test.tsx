import { fireEvent, render, screen } from "@testing-library/react-native"

import { Dropdown } from "../dropdown.native"
import { DropdownMenu } from "../menu/dropdownMenu.native"
import { DropdownItem } from "./dropdownItem.native"

it("does not select a disabled item", async () => {
  const select = jest.fn()
  await render(
    <Dropdown defaultOpen>
      <DropdownMenu>
        <DropdownItem disabled onSelect={select} testId="item">
          Disabled
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
  await fireEvent.press(screen.getByTestId("item"))
  expect(select).not.toHaveBeenCalled()
  expect(screen.getByText("Disabled")).toBeTruthy()
})
