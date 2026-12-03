import { ProgressCircleContent } from "./content/progressCircleContent.web"
import { ProgressCircleItem } from "./item/progressCircleItem.web"
import { ProgressCircleItems } from "./items/progressCircleItems.web"
import { ProgressCircleLabel } from "./label/progressCircleLabel.web"
import { ProgressCircle } from "./progressCircle.web"
import { ProgressCircleValue } from "./value/progressCircleValue.web"

const meta: { title: string; component: typeof ProgressCircle } = {
  title: "Components/ProgressCircle",
  component: ProgressCircle,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <ProgressCircle value={56} />,
}

export const FullAnatomy: { render: () => React.JSX.Element } = {
  render: () => (
    <ProgressCircle
      size="large"
      max={50}
      getValueText={(value) => `${value} Go`}
    >
      <ProgressCircleItems>
        <ProgressCircleItem value={10} />
        <ProgressCircleItem value={5} color="information" />
        <ProgressCircleItem value={10} color="success" />
      </ProgressCircleItems>
      <ProgressCircleContent>
        <ProgressCircleValue />
        <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
      </ProgressCircleContent>
    </ProgressCircle>
  ),
}

export const ValueAndLabel: { render: () => React.JSX.Element } = {
  render: () => (
    <ProgressCircle value={25} max={50} getValueText={(value) => `${value} Go`}>
      <ProgressCircleContent>
        <ProgressCircleValue />
        <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
      </ProgressCircleContent>
    </ProgressCircle>
  ),
}

export const Sizes: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      {(["small", "default", "large"] as const).map((size) => (
        <ProgressCircle
          key={size}
          value={25}
          max={50}
          size={size}
          getValueText={(value) => `${value} Go`}
        >
          <ProgressCircleContent>
            <ProgressCircleValue />
            <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
          </ProgressCircleContent>
        </ProgressCircle>
      ))}
    </div>
  ),
}

export const Stacked: { render: () => React.JSX.Element } = {
  render: () => (
    <ProgressCircle>
      <ProgressCircleItems>
        <ProgressCircleItem value={15} />
        <ProgressCircleItem value={15} color="information" />
        <ProgressCircleItem value={15} color="success" />
        <ProgressCircleItem value={30} color="warning" />
      </ProgressCircleItems>
      <ProgressCircleContent>
        <ProgressCircleValue />
      </ProgressCircleContent>
    </ProgressCircle>
  ),
}

export const Colors: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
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
        <ProgressCircle key={color} value={50} color={color} size="small" />
      ))}
    </div>
  ),
}
