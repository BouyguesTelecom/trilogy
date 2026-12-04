import { Switch } from "../switch/switch.web"
import { FieldContent } from "./content/fieldContent.web"
import { FieldDescription } from "./description/fieldDescription.web"
import { FieldError } from "./error/fieldError.web"
import { Field } from "./field.web"
import { FieldGroup } from "./group/fieldGroup.web"
import { FieldLabel } from "./label/fieldLabel.web"
import { FieldLegend } from "./legend/fieldLegend.web"
import { FieldSet } from "./set/fieldSet.web"

const meta: { title: string; component: typeof Field } = {
  title: "Components/Field",
  component: Field,
}
export default meta

export const Vertical: { render: () => React.JSX.Element } = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="field-email">Email</FieldLabel>
      <input id="field-email" type="email" />
      <FieldDescription>
        We only write to you about your order.
      </FieldDescription>
    </Field>
  ),
}

export const WithSwitch: { render: () => React.JSX.Element } = {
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

export const Alignment: { render: () => React.JSX.Element } = {
  render: () => (
    <Field
      orientation="horizontal"
      justifyContent="space-between"
      alignItems="flex-start"
    >
      <FieldContent>
        <FieldLabel htmlFor="switch-alignment">Share across devices</FieldLabel>
        <FieldDescription>
          Focus is shared across devices, and turns off when you leave the app.
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-alignment" />
    </Field>
  ),
}

export const WithError: { render: () => React.JSX.Element } = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="field-name">Name</FieldLabel>
      <input id="field-name" />
      <FieldError>The name is required.</FieldError>
    </Field>
  ),
}

export const Complete: { render: () => React.JSX.Element } = {
  render: () => (
    <FieldGroup>
      <FieldSet>
        <FieldLegend>Notifications</FieldLegend>
        <Field orientation="horizontal" justifyContent="space-between">
          <FieldContent>
            <FieldLabel htmlFor="switch-email">Email</FieldLabel>
            <FieldDescription>Receive a summary each morning.</FieldDescription>
          </FieldContent>
          <Switch id="switch-email" defaultChecked />
        </Field>
        <Field orientation="horizontal" justifyContent="space-between">
          <FieldContent>
            <FieldLabel htmlFor="switch-push">Push</FieldLabel>
            <FieldDescription>
              Receive an alert for each reply.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-push" />
        </Field>
      </FieldSet>
    </FieldGroup>
  ),
}
