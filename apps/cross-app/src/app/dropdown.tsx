import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@trilogy-ds/react"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function DropdownScreen() {
  return (
    <ScrollView>
      <Wrapper title="Dropdown">
        <Dropdown>
          <DropdownTrigger>
            <Button>Ouvrir le menu</Button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>
              <IconCamera /> Item name
            </DropdownItem>
            <DropdownItem active>Active</DropdownItem>
            <DropdownItem>Another action</DropdownItem>
            <DropdownItem disabled>Unavailable</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </Wrapper>
    </ScrollView>
  )
}
