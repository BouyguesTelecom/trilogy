import { useState } from "react"

import { SegmentedControlItem } from "./item/segmentedControlItem.web"
import { SegmentedControl } from "./segmentedControl.web"

const meta: { title: string; component: typeof SegmentedControl } = {
  title: "Components/SegmentedControl",
  component: SegmentedControl,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <SegmentedControl accessibilityLabel="View" defaultValue="day">
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  ),
}

const ControlledExample = () => {
  const [view, setView] = useState("week")
  return (
    <SegmentedControl
      accessibilityLabel="View"
      value={view}
      onValueChange={setView}
    >
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  )
}

export const Controlled: { render: () => React.JSX.Element } = {
  render: () => <ControlledExample />,
}

export const Disabled: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <SegmentedControl accessibilityLabel="View" defaultValue="day">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week" disabled>
          Week
        </SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl accessibilityLabel="View" defaultValue="day" disabled>
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
      </SegmentedControl>
    </div>
  ),
}
