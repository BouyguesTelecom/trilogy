import { Dropdown } from "./dropdown.web"
import { DropdownGroup } from "./group/dropdownGroup.web"
import { DropdownItem } from "./item/dropdownItem.web"
import { DropdownMenu } from "./menu/dropdownMenu.web"
import { DropdownSeparator } from "./separator/dropdownSeparator.web"
import { DropdownTrigger } from "./trigger/dropdownTrigger.web"

const meta: { title: string; component: typeof Dropdown } = {
  title: "Components/Dropdown",
  component: Dropdown,
}
export default meta
export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Dropdown>
      <DropdownTrigger>
        <button type="button">Actions</button>
      </DropdownTrigger>
      <DropdownMenu>
        <DropdownGroup>
          <DropdownItem>Edit</DropdownItem>
          <DropdownItem active>Current</DropdownItem>
        </DropdownGroup>
        <DropdownSeparator />
        <DropdownItem disabled>Unavailable</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}
