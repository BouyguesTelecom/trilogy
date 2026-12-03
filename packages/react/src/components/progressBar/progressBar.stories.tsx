import { ProgressBarItem } from "./item/progressBarItem.web"
import { ProgressBarItems } from "./items/progressBarItems.web"
import { ProgressBarLabel } from "./label/progressBarLabel.web"
import { ProgressBarMark } from "./mark/progressBarMark.web"
import { ProgressBarMarks } from "./marks/progressBarMarks.web"
import { ProgressBar } from "./progressBar.web"
import { ProgressBarValue } from "./value/progressBarValue.web"

const meta: { title: string; component: typeof ProgressBar } = {
  title: "Components/ProgressBar",
  component: ProgressBar,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <ProgressBar value={56} />,
}

export const FullAnatomy: { render: () => React.JSX.Element } = {
  render: () => (
    <ProgressBar
      min={0}
      max={100}
      getValueText={(value, max) => `${value} / ${max} GB`}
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
  ),
}

export const LabelAndValue: { render: () => React.JSX.Element } = {
  render: () => (
    <ProgressBar value={56}>
      <ProgressBarLabel>Upload progress</ProgressBarLabel>
      <ProgressBarValue />
    </ProgressBar>
  ),
}

export const FormattedValue: { render: () => React.JSX.Element } = {
  render: () => (
    <ProgressBar
      value={65}
      getValueText={(value, max) => `${value} / ${max} GB`}
    >
      <ProgressBarLabel>Storage</ProgressBarLabel>
      <ProgressBarValue />
    </ProgressBar>
  ),
}

export const Stacked: { render: () => React.JSX.Element } = {
  render: () => (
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
  ),
}

export const Colors: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
    </div>
  ),
}

export const Marks: { render: () => React.JSX.Element } = {
  render: () => (
    <ProgressBar value={45}>
      <ProgressBarLabel>Level</ProgressBarLabel>
      <ProgressBarMarks>
        <ProgressBarMark value={0}>Start</ProgressBarMark>
        <ProgressBarMark value={50}>Half</ProgressBarMark>
        <ProgressBarMark value={100}>Done</ProgressBarMark>
      </ProgressBarMarks>
    </ProgressBar>
  ),
}
