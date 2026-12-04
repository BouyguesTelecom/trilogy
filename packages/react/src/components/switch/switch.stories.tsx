import { useState } from "react"

import { FieldContent } from "../field/content/fieldContent.web"
import { FieldDescription } from "../field/description/fieldDescription.web"
import { Field } from "../field/field.web"
import { FieldLabel } from "../field/label/fieldLabel.web"
import { Switch } from "./switch.web"

const meta: { title: string; component: typeof Switch } = {
  title: "Components/Switch",
  component: Switch,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Switch label="Enable notifications" />,
}

export const WithoutLabel: { render: () => React.JSX.Element } = {
  render: () => <Switch accessibilityLabel="Enable notifications" />,
}

export const InAField: { render: () => React.JSX.Element } = {
  render: () => (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="switch-focus-mode">
          Share across devices
        </FieldLabel>
        <FieldDescription>
          Focus is shared across devices, and turns off when you leave the app.
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode" />
    </Field>
  ),
}

export const LabelOnTheLeft: { render: () => React.JSX.Element } = {
  render: () => <Switch label="Enable notifications" labelPlacement="left" />,
}

export const FullWidth: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "grid", gap: 24, width: 360 }}>
      <Switch fullWidth label="Label on the right" />
      <Switch
        fullWidth
        defaultChecked
        label="Label on the left"
        labelPlacement="left"
      />
    </div>
  ),
}

export const Disabled: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <Switch disabled label="Disabled off" />
      <Switch disabled defaultChecked label="Disabled on" />
    </div>
  ),
}

const ControlledExample = () => {
  const [checked, setChecked] = useState(false)
  return (
    <Switch
      checked={checked}
      onCheckedChange={setChecked}
      label={checked ? "On" : "Off"}
    />
  )
}

export const Controlled: { render: () => React.JSX.Element } = {
  render: () => <ControlledExample />,
}
