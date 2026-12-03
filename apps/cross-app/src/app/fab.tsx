import { useState } from "react"
import {
  Card,
  ClickEvent,
  Fab,
  InteractionEvent,
  Text,
} from "@trilogy-ds/react"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function FabScreen() {
  const [status, setStatus] = useState("Nothing yet")
  return (
    <ScrollView>
      <Wrapper title="Fab (long press on mobile)">
        <Fab icon={<IconCamera />}>New conversation</Fab>
      </Wrapper>

      <Wrapper title="Fab extended">
        <Fab icon={<IconCamera />} extended>
          New conversation
        </Fab>
      </Wrapper>

      <Wrapper title="Fab delay 1000 ms, timeout 3000 ms">
        <Fab icon={<IconCamera />} delay={1000} timeout={3000}>
          New conversation
        </Fab>
      </Wrapper>

      <Wrapper title="Fab icon only">
        <Fab icon={<IconCamera />} accessibilityLabel="New conversation" />
      </Wrapper>

      <Wrapper title="Fab disabled">
        <Fab icon={<IconCamera />} disabled>
          New conversation
        </Fab>
      </Wrapper>

      <Wrapper title="Fab placement">
        <Card style={{ height: 200, position: "relative" }}>
          <Fab icon={<IconCamera />} placement={{ top: 16, left: 16 }} />
          <Fab icon={<IconCamera />} placement={{ top: 16, right: 16 }} />
          <Fab icon={<IconCamera />} placement={{ bottom: 16, left: 16 }} />
          <Fab icon={<IconCamera />} placement={{ bottom: 16, right: 16 }}>
            Bottom right
          </Fab>
        </Card>
      </Wrapper>

      <Wrapper title="Fab fixed">
        <Fab fixed icon={<IconCamera />} placement={{ bottom: 16, right: 16 }}>
          Bottom right
        </Fab>
      </Wrapper>
      <Wrapper title="Fab onClick and onExtendedChange receive the event">
        <Fab
          icon={<IconCamera />}
          onClick={(event: ClickEvent) =>
            setStatus(`clicked, ${event ? "with event" : "without event"}`)
          }
          onExtendedChange={(extended: boolean, event?: InteractionEvent) =>
            setStatus(
              `extended: ${extended}, ${event ? "with event" : "without event"}`
            )
          }
        >
          New conversation
        </Fab>
        <Text>{status}</Text>
      </Wrapper>
    </ScrollView>
  )
}
