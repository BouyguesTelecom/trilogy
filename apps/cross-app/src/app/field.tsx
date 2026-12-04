import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Switch,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function FieldScreen() {
  return (
    <ScrollView>
      <Wrapper title="Field with a switch">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-focus-mode">
              Partager entre appareils
            </FieldLabel>
            <FieldDescription>
              Le focus est partagé entre vos appareils, et s’arrête quand vous
              quittez l’app.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-focus-mode" />
        </Field>
      </Wrapper>

      <Wrapper title="Field alignment">
        <Field
          orientation="horizontal"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <FieldContent>
            <FieldLabel htmlFor="switch-alignment">
              Partager entre appareils
            </FieldLabel>
            <FieldDescription>
              Le focus est partagé entre vos appareils, et s’arrête quand vous
              quittez l’app.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-alignment" />
        </Field>
      </Wrapper>

      <Wrapper title="Field vertical">
        <Field>
          <FieldLabel htmlFor="switch-vertical">Mode sombre</FieldLabel>
          <Switch id="switch-vertical" />
          <FieldDescription>Change l’apparence de l’app.</FieldDescription>
        </Field>
      </Wrapper>

      <Wrapper title="Field with an error">
        <Field orientation="horizontal" justifyContent="space-between">
          <FieldContent>
            <FieldLabel htmlFor="switch-terms">
              Accepter les conditions
            </FieldLabel>
            <FieldError>Vous devez accepter les conditions.</FieldError>
          </FieldContent>
          <Switch id="switch-terms" />
        </Field>
      </Wrapper>

      <Wrapper title="Field set and group">
        <FieldGroup>
          <FieldSet accessibilityLabel="Notifications">
            <FieldLegend>Notifications</FieldLegend>
            <Field orientation="horizontal" justifyContent="space-between">
              <FieldContent>
                <FieldLabel htmlFor="switch-email">E-mail</FieldLabel>
                <FieldDescription>Un résumé chaque matin.</FieldDescription>
              </FieldContent>
              <Switch id="switch-email" defaultChecked />
            </Field>
            <Field orientation="horizontal" justifyContent="space-between">
              <FieldContent>
                <FieldLabel htmlFor="switch-push">Push</FieldLabel>
                <FieldDescription>
                  Une alerte à chaque réponse.
                </FieldDescription>
              </FieldContent>
              <Switch id="switch-push" />
            </Field>
          </FieldSet>
        </FieldGroup>
      </Wrapper>
    </ScrollView>
  )
}
