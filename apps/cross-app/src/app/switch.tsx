import { useState } from "react"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  Switch,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function SwitchScreen() {
  const [checked, setChecked] = useState(false)
  return (
    <ScrollView>
      <Wrapper title="Switch">
        <Switch label="Activer les notifications" />
      </Wrapper>

      <Wrapper title="Switch label on the left">
        <Switch label="Activer les notifications" labelPlacement="left" />
      </Wrapper>

      <Wrapper title="Switch full width">
        <Switch fullWidth label="Label à droite" />
        <Switch
          fullWidth
          defaultChecked
          label="Label à gauche"
          labelPlacement="left"
        />
      </Wrapper>

      <Wrapper title="Switch in a field">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-focus-mode">
              Partager entre appareils
            </FieldLabel>
            <FieldDescription>
              Le focus est partagé entre vos appareils.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-focus-mode" />
        </Field>
      </Wrapper>

      <Wrapper title="Switch without label">
        <Switch accessibilityLabel="Activer les notifications" />
      </Wrapper>

      <Wrapper title="Switch controlled">
        <Switch
          checked={checked}
          onCheckedChange={setChecked}
          label={checked ? "Activé" : "Désactivé"}
        />
      </Wrapper>

      <Wrapper title="Switch disabled">
        <Switch disabled label="Désactivé, éteint" />
        <Switch disabled defaultChecked label="Désactivé, allumé" />
      </Wrapper>
    </ScrollView>
  )
}
