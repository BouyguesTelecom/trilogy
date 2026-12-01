import { fireEvent, screen } from "@testing-library/react-native"
import { type TextStyle } from "react-native"

import { renderDropdownNative as render } from "../../../../tests/renderDropdownNative"
import { theme } from "../../../constants/theme"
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

it("renders the active item label in semibold", async () => {
  await render(
    <Dropdown defaultOpen>
      <DropdownMenu>
        <DropdownItem active>Item name</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )

  expect(screen.getByText("Item name")).toHaveStyle({
    fontWeight: String(
      theme.fonts.fontWeightSemibold
    ) as TextStyle["fontWeight"],
  })
})

it("applies spacing-sm padding and radius-sm to an item", async () => {
  await render(
    <Dropdown defaultOpen>
      <DropdownMenu>
        <DropdownItem testId="item">Item name</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )

  expect(screen.getByTestId("item")).toHaveStyle({
    padding: theme.spacings.spacingSm,
    borderRadius: theme.radius.radiusSm,
  })
})

it("allows long item text to shrink and wrap", async () => {
  await render(
    <Dropdown defaultOpen>
      <DropdownMenu>
        <DropdownItem testId="long-item">
          ThisIsAnExtremelyLongUnbrokenLabelThatMustWrapInsideTheDropdownItem
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )

  expect(screen.getByText(/ThisIsAnExtremelyLong/)).toHaveStyle({
    flexShrink: 1,
    flexWrap: "wrap",
  })
})
