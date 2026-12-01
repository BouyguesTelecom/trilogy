import {
  Button,
  Dropdown,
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
            <DropdownItem>
              <IconCamera /> Item name
            </DropdownItem>
            <DropdownItem active>
              ActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActivevActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActivevActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActivevActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActiveActivev
            </DropdownItem>
            <DropdownSeparator />
            <DropdownItem>Another action</DropdownItem>
            <DropdownItem disabled>Unavailable</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </Wrapper>
    </ScrollView>
  )
}
