import { useState } from "react"

import { Field } from "../field/field.web"
import { FieldLabel } from "../field/label/fieldLabel.web"
import { InputGroupAddOn } from "./addon/inputGroupAddOn.web"
import { InputGroup } from "./group/inputGroup.web"
import { Input } from "./input.web"
import { InputProgressBar } from "./progressBar/inputProgressBar.web"
import { InputRule } from "./rule/inputRule.web"
import { InputRules } from "./rules/inputRules.web"
import { InputSecurity } from "./security/inputSecurity.web"

const meta: { title: string; component: typeof Input } = {
  title: "Components/Input",
  component: Input,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Input label="Email" type="email" />,
}
export const InAField: { render: () => React.JSX.Element } = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="story-email">Email</FieldLabel>
      <Input id="story-email" type="email" />
    </Field>
  ),
}
export const AddOns: { render: () => React.JSX.Element } = {
  render: () => (
    <InputGroup>
      <InputGroupAddOn>€</InputGroupAddOn>
      <Input accessibilityLabel="Amount" type="number" />
      <InputGroupAddOn>EUR</InputGroupAddOn>
    </InputGroup>
  ),
}
const ControlledExample = () => {
  const [value, setValue] = useState("")
  return (
    <Input accessibilityLabel="Name" value={value} onValueChange={setValue} />
  )
}
export const Controlled: { render: () => React.JSX.Element } = {
  render: () => <ControlledExample />,
}
export const Error: { render: () => React.JSX.Element } = {
  render: () => <Input accessibilityLabel="Name" status="error" />,
}
const RequirementsExample = () => {
  const [password, setPassword] = useState("")
  const rules = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "One number", valid: /[0-9]/.test(password) },
    { label: "One uppercase letter", valid: /[A-Z]/.test(password) },
  ]
  return (
    <Field>
      <Input
        label="Password"
        type="password"
        value={password}
        onValueChange={setPassword}
      />
      <InputSecurity>
        <InputProgressBar accessibilityLabel="Password requirements met" />
        <InputRules accessibilityLabel="Password requirements">
          {rules.map((rule) => (
            <InputRule key={rule.label} valid={rule.valid}>
              {rule.label}
            </InputRule>
          ))}
        </InputRules>
      </InputSecurity>
    </Field>
  )
}
export const Requirements: { render: () => React.JSX.Element } = {
  render: () => <RequirementsExample />,
}
