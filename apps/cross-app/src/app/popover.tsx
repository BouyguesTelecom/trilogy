import { useState } from "react"
import {
  Button,
  InteractionEvent,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Text,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function PopoverScreen() {
  const [status, setStatus] = useState("Nothing yet")
  return (
    <ScrollView>
      <Wrapper title="Popover">
        <Popover>
          <PopoverTrigger>Open Popover</PopoverTrigger>
          <PopoverContent>
            <Text size="sm">Popover content</Text>
          </PopoverContent>
        </Popover>
      </Wrapper>

      <Wrapper title="Popover with Button trigger">
        <Popover>
          <PopoverTrigger>
            <Button>Ouvrir le popover</Button>
          </PopoverTrigger>
          <PopoverContent>
            <Text size="sm">lorem ipsum</Text>
          </PopoverContent>
        </Popover>
      </Wrapper>

      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <Wrapper key={placement} title={`Popover placement ${placement}`}>
          <Popover placement={placement}>
            <PopoverTrigger>{placement}</PopoverTrigger>
            <PopoverContent>
              <Text size="sm">Popover content</Text>
            </PopoverContent>
          </Popover>
        </Wrapper>
      ))}
      <Wrapper title="Popover onOpenChange receives the event">
        <Popover
          onOpenChange={(open: boolean, event?: InteractionEvent) => {
            console.log("Popover open change event:", event)
            setStatus(
              `open: ${open}, ${event ? "with event" : "without event"}`
            )
          }}
        >
          <PopoverTrigger>Open Popover</PopoverTrigger>
          <PopoverContent>
            <Text size="sm">Popover content</Text>
          </PopoverContent>
        </Popover>
        <Text>{status}</Text>
      </Wrapper>
    </ScrollView>
  )
}
