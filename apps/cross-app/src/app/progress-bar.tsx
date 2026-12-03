import {
  ProgressBar,
  ProgressBarItem,
  ProgressBarItems,
  ProgressBarLabel,
  ProgressBarMark,
  ProgressBarMarks,
  ProgressBarValue,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function ProgressBarScreen() {
  return (
    <ScrollView>
      <Wrapper title="ProgressBar">
        <ProgressBar value={56} />
      </Wrapper>

      <Wrapper title="ProgressBar full anatomy">
        <ProgressBar
          min={0}
          max={100}
          getValueText={(value: number, max: number) => `${value} / ${max} GB`}
        >
          <ProgressBarLabel>Disk usage</ProgressBarLabel>
          <ProgressBarValue />
          <ProgressBarItems>
            <ProgressBarItem value={15} />
            <ProgressBarItem value={15} color="information" />
            <ProgressBarItem value={15} color="success" />
            <ProgressBarItem value={30} color="warning" />
          </ProgressBarItems>
          <ProgressBarMarks>
            <ProgressBarMark value={0}>0</ProgressBarMark>
            <ProgressBarMark value={50}>50 GB</ProgressBarMark>
            <ProgressBarMark value={100}>100 GB</ProgressBarMark>
          </ProgressBarMarks>
        </ProgressBar>
      </Wrapper>

      <Wrapper title="ProgressBar label and value">
        <ProgressBar value={56}>
          <ProgressBarLabel>Upload progress</ProgressBarLabel>
          <ProgressBarValue />
        </ProgressBar>
      </Wrapper>

      <Wrapper title="ProgressBar formatted value">
        <ProgressBar
          value={65}
          getValueText={(value: number, max: number) => `${value} / ${max} GB`}
        >
          <ProgressBarLabel>Storage</ProgressBarLabel>
          <ProgressBarValue />
        </ProgressBar>
      </Wrapper>

      <Wrapper title="ProgressBar stacked">
        <ProgressBar>
          <ProgressBarLabel>Disk usage</ProgressBarLabel>
          <ProgressBarValue />
          <ProgressBarItems>
            <ProgressBarItem value={15} />
            <ProgressBarItem value={15} color="information" />
            <ProgressBarItem value={15} color="success" />
            <ProgressBarItem value={30} color="warning" />
          </ProgressBarItems>
        </ProgressBar>
      </Wrapper>

      <Wrapper title="ProgressBar colors">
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
          <ProgressBar key={color} value={50} color={color}>
            <ProgressBarLabel>{color}</ProgressBarLabel>
          </ProgressBar>
        ))}
      </Wrapper>

      <Wrapper title="ProgressBar scale (min 20, max 120)">
        <ProgressBar value={30} min={20} max={120}>
          <ProgressBarLabel>Temperature</ProgressBarLabel>
          <ProgressBarValue />
        </ProgressBar>
      </Wrapper>

      <Wrapper title="ProgressBar marks">
        <ProgressBar value={45}>
          <ProgressBarLabel>Level</ProgressBarLabel>
          <ProgressBarMarks>
            <ProgressBarMark value={0}>Start</ProgressBarMark>
            <ProgressBarMark value={50}>Half</ProgressBarMark>
            <ProgressBarMark value={100}>Done</ProgressBarMark>
          </ProgressBarMarks>
        </ProgressBar>
      </Wrapper>
    </ScrollView>
  )
}
