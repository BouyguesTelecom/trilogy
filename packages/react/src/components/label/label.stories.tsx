import { LabelSize } from "./label.types"
import { Label } from "./label.web"

const meta: { title: string; component: typeof Label } = {
  title: "Components/Label",
  component: Label,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <>
      <Label htmlFor="email">Email</Label>
      <input id="email" type="email" />
    </>
  ),
}

export const AllSizes: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      {Object.values(LabelSize).map((size) => (
        <Label key={size} size={size}>
          Label {size}
        </Label>
      ))}
    </div>
  ),
}
