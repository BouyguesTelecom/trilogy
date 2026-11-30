import {
  Button,
  Dropdown,
  DropdownGroup,
  DropdownItem,
  DropdownMenu,
  DropdownSeparator,
  DropdownTrigger,
} from "@trilogy-ds/react"
import { Pressable, Text } from "react-native"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function DropdownScreen() {
  return (
    <ScrollView>
      <Wrapper title="Dropdown">
        <Dropdown>
          <DropdownTrigger scrollLock>
            <Button>Ouvrir le menu</Button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownGroup>
              <DropdownItem>
                <IconCamera /> Item name
              </DropdownItem>
              <DropdownItem active>Active</DropdownItem>
            </DropdownGroup>
            <DropdownSeparator />
            <DropdownGroup>
              <DropdownItem>Another action</DropdownItem>
              <DropdownItem disabled>Unavailable</DropdownItem>
            </DropdownGroup>
          </DropdownMenu>
        </Dropdown>
      </Wrapper>
    </ScrollView>
  )
}
