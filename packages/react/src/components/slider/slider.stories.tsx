import { useState } from "react"

import { Slider } from "./slider.web"

const meta: { title: string; component: typeof Slider } = {
  title: "Components/Slider",
  component: Slider,
}
export default meta

const temperatures = [
  { value: 0, label: "0°C" },
  { value: 20, label: "20°C" },
  { value: 37, label: "37°C" },
  { value: 100, label: "100°C" },
]

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Slider defaultValue={[33]} max={100} step={1} label="Volume" />
  ),
}

export const Range: { render: () => React.JSX.Element } = {
  render: () => (
    <Slider
      defaultValue={[20, 80]}
      label="Price"
      thumbLabels={["Minimum price", "Maximum price"]}
    />
  ),
}

export const ThreeThumbs: { render: () => React.JSX.Element } = {
  render: () => (
    <Slider
      defaultValue={[10, 50, 90]}
      label="Thresholds"
      minStepsBetweenThumbs={5}
    />
  ),
}

export const Small: { render: () => React.JSX.Element } = {
  render: () => <Slider defaultValue={[40]} size="small" label="Brightness" />,
}

export const Marks: { render: () => React.JSX.Element } = {
  render: () => (
    <Slider
      defaultValue={[37]}
      label="Temperature"
      marks={temperatures}
      getValueText={(value) => `${value} degrees Celsius`}
    />
  ),
}

export const Disabled: { render: () => React.JSX.Element } = {
  render: () => <Slider defaultValue={[50]} label="Budget" disabled />,
}

export const Controlled: { render: () => React.JSX.Element } = {
  render: () => {
    const Example = () => {
      const [value, setValue] = useState([25, 75])
      return (
        <div style={{ display: "grid", gap: 16 }}>
          <Slider value={value} onValueChange={setValue} label="Range" />
          <span>{value.join(" - ")}</span>
        </div>
      )
    }
    return <Example />
  },
}
