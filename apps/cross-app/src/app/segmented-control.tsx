import { useState } from "react"
import { SegmentedControl, SegmentedControlItem } from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function SegmentedControlScreen() {
  const [view, setView] = useState("week")

  return (
    <ScrollView>
      <Wrapper title="SegmentedControl">
        <SegmentedControl accessibilityLabel="View" defaultValue="day">
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
      </Wrapper>

      <Wrapper title="SegmentedControl controlled">
        <SegmentedControl
          accessibilityLabel="View"
          value={view}
          onValueChange={setView}
        >
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
      </Wrapper>

      <Wrapper title="SegmentedControl disabled item">
        <SegmentedControl accessibilityLabel="View" defaultValue="day">
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week" disabled>
            Week
          </SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
      </Wrapper>

      <Wrapper title="SegmentedControl disabled">
        <SegmentedControl accessibilityLabel="View" defaultValue="day" disabled>
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
        </SegmentedControl>
      </Wrapper>
    </ScrollView>
  )
}
