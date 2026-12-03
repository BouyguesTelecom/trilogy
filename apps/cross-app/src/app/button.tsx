import { useState } from "react"
import { Button, ButtonList, ClickEvent, Text } from "@trilogy-ds/react"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function ButtonScreen() {
  const [clicked, setClicked] = useState("No click yet")
  return (
    <ScrollView>
      <Wrapper title="Buttons">
        <Button variant="primary">
          <IconCamera />
          Primarsfdsfsfskny <IconCamera />
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="conversion">Conversion</Button>
      </Wrapper>

      <Wrapper title="Button List">
        <ButtonList>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="conversion">Conversion</Button>
        </ButtonList>
      </Wrapper>

      <Wrapper title="Buttons List Row">
        <ButtonList orientation="horizontal">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="conversion">Conversion</Button>
        </ButtonList>
      </Wrapper>

      <Wrapper title="Disabled Buttons">
        <ButtonList orientation="horizontal">
          <Button variant="primary" disabled>
            Primary
          </Button>
          <Button variant="secondary" disabled>
            Secondary
          </Button>
          <Button variant="ghost" disabled>
            Ghost
          </Button>
          <Button variant="conversion" disabled>
            Conversion
          </Button>
        </ButtonList>
      </Wrapper>
      <Wrapper title="Button onClick receives the event">
        <Button
          onClick={(event: ClickEvent) => {
            console.log("Button click event:", event)
            setClicked(event ? "Clicked, event received" : "Clicked, no event")
          }}
        >
          Click me
        </Button>
        <Text>{clicked}</Text>
      </Wrapper>
    </ScrollView>
  )
}
