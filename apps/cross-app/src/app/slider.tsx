import { useState } from "react"
import { InteractionEvent, Slider, Text } from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const TEMPERATURES = [
  { value: 0, label: "0°C" },
  { value: 20, label: "20°C" },
  { value: 37, label: "37°C" },
  { value: 100, label: "100°C" },
]

export default function SliderScreen() {
  const [last, setLast] = useState("No change yet")
  const [range, setRange] = useState([25, 75])
  return (
    <ScrollView>
      <Wrapper title="Slider">
        <Slider defaultValue={[33]} max={100} step={1} label="Volume" />
      </Wrapper>

      <Wrapper title="Slider (small)">
        <Slider defaultValue={[40]} size="small" label="Brightness" />
      </Wrapper>

      <Wrapper title="Slider (range)">
        <Slider
          defaultValue={[20, 80]}
          label="Price"
          thumbLabels={["Minimum price", "Maximum price"]}
        />
      </Wrapper>

      <Wrapper title="Slider (three thumbs)">
        <Slider
          defaultValue={[10, 50, 90]}
          label="Thresholds"
          minStepsBetweenThumbs={5}
        />
      </Wrapper>

      <Wrapper title="Slider (marks)">
        <Slider
          defaultValue={[37]}
          label="Temperature"
          marks={TEMPERATURES}
          getValueText={(value: number) => `${value} degrees Celsius`}
        />
      </Wrapper>

      <Wrapper title="Slider (disabled)">
        <Slider defaultValue={[50]} label="Budget" disabled />
      </Wrapper>

      <Wrapper title="Slider (controlled)">
        <Slider value={range} onValueChange={setRange} label="Range" />
        <Text>{range.join(" - ")}</Text>
      </Wrapper>
      <Wrapper title="Slider onValueChange and onValueCommit receive the event">
        <Slider
          defaultValue={[40]}
          label="Volume"
          onValueChange={(value: number[], event?: InteractionEvent) => {
            console.log("Slider value change event:", event)
            setLast(
              `change: ${value.join(" - ")}, ${event ? "with event" : "without event"}`
            )
          }}
          onValueCommit={(value: number[], event?: InteractionEvent) => {
            console.log("Slider value commit event:", event)
            setLast(
              `commit: ${value.join(" - ")}, ${event ? "with event" : "without event"}`
            )
          }}
        />
        <Text>{last}</Text>
      </Wrapper>
    </ScrollView>
  )
}
