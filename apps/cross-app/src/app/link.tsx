import { useState } from "react"
import { Link, Text } from "@trilogy-ds/react"
import type { ClickEvent } from "@trilogy-ds/react"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function LinkScreen() {
  const [last, setLast] = useState("Not pressed yet")
  return (
    <ScrollView>
      <Wrapper title="Link">
        <Link href="https://example.com">Link</Link>
      </Wrapper>

      <Wrapper title="Link inside a text">
        <Text size="base">
          Read the <Link href="https://example.com">documentation</Link> before
          you start.
        </Text>
      </Wrapper>

      <Wrapper title="Link colors">
        {(
          [
            "primary",
            "secondary",
            "information",
            "accent",
            "success",
            "warning",
            "error",
            "brand",
          ] as const
        ).map((color) => (
          <Link key={color} href="https://example.com" color={color}>
            {color}
          </Link>
        ))}
      </Wrapper>

      <Wrapper title="Link sizes">
        {(["xs", "sm", "base", "md", "lg", "xl", "xxl"] as const).map(
          (size) => (
            <Link key={size} href="https://example.com" size={size}>
              {size}
            </Link>
          )
        )}
      </Wrapper>

      <Wrapper title="Link with an icon">
        <Link href="https://example.com" blank>
          Open the site <IconCamera />
        </Link>
      </Wrapper>

      <Wrapper title="Link to (used as href without a router)">
        <Link to="https://example.com">Link from to</Link>
      </Wrapper>

      <Wrapper title="Link onClick receives the event (preventDefault cancels the navigation)">
        <Link
          href="https://example.com"
          onClick={(event: ClickEvent) => {
            event.preventDefault()
            setLast(event ? "Pressed, event received" : "Pressed, no event")
          }}
        >
          Press me
        </Link>
        <Text>{last}</Text>
      </Wrapper>
    </ScrollView>
  )
}
