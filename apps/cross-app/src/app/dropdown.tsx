import { useState } from "react"
import {
  Button,
  ClickEvent,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  InteractionEvent,
  Text,
} from "@trilogy-ds/react"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function DropdownScreen() {
  const [status, setStatus] = useState("Nothing yet")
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
      <Wrapper title="Dropdown onOpenChange and onSelect receive the event">
        <Dropdown
          onOpenChange={(open: boolean, event?: InteractionEvent) => {
            console.log("Dropdown open change event:", event)
            setStatus(
              `open: ${open}, ${event ? "with event" : "without event"}`
            )
          }}
        >
          <DropdownTrigger>
            <Button>Ouvrir le menu</Button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem
              onSelect={(event: ClickEvent) => {
                console.log("Dropdown select event:", event)
                setStatus(`selected, ${event ? "with event" : "without event"}`)
              }}
            >
              Select me
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
        <Text>{status}</Text>
      </Wrapper>
    </ScrollView>
  )
}
