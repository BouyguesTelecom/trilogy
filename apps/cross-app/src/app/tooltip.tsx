import { useState } from "react"
import {
  Button,
  InteractionEvent,
  Text,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function TooltipScreen() {
  const [status, setStatus] = useState("Nothing yet")
  return (
    <ScrollView>
      <Wrapper title="Tooltip (long press on mobile)">
        <Tooltip>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>Lorem ipsum dolor sit amet</TooltipContent>
        </Tooltip>
      </Wrapper>

      <Wrapper title="Tooltip with Button trigger">
        <Tooltip>
          <TooltipTrigger>
            <Button>Ouvrir le tooltip</Button>
          </TooltipTrigger>
          <TooltipContent>
            <Text size="sm" color="inverse">
              lorem ipsum
            </Text>
          </TooltipContent>
        </Tooltip>
      </Wrapper>

      <Wrapper title="Tooltip delay 1000 ms, timeout 3000 ms">
        <Tooltip delay={1000} timeout={3000}>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>Disappears after 3 seconds</TooltipContent>
        </Tooltip>
      </Wrapper>

      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <Wrapper key={placement} title={`Tooltip placement ${placement}`}>
          <Tooltip placement={placement}>
            <TooltipTrigger>{placement}</TooltipTrigger>
            <TooltipContent>Lorem ipsum</TooltipContent>
          </Tooltip>
        </Wrapper>
      ))}

      {(["secondary", "primary-subtle", "success", "error"] as const).map(
        (background) => (
          <Wrapper key={background} title={`Tooltip background ${background}`}>
            <Tooltip>
              <TooltipTrigger>{background}</TooltipTrigger>
              <TooltipContent background={background}>
                Lorem ipsum
              </TooltipContent>
            </Tooltip>
          </Wrapper>
        )
      )}
      <Wrapper title="Tooltip onOpenChange (no event on a timer or long press)">
        <Tooltip
          onOpenChange={(open: boolean, event?: InteractionEvent) => {
            console.log("Tooltip open change event:", event)
            setStatus(
              `open: ${open}, ${event ? "with event" : "without event"}`
            )
          }}
        >
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>Lorem ipsum</TooltipContent>
        </Tooltip>
        <Text>{status}</Text>
      </Wrapper>
    </ScrollView>
  )
}
