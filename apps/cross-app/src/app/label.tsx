import { Label, LabelSize } from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function LabelScreen() {
  return (
    <ScrollView>
      <Wrapper title="Label">
        <Label>Adresse e-mail</Label>
      </Wrapper>

      <Wrapper title="Label sizes">
        {Object.values(LabelSize).map((size) => (
          <Label key={size} size={size}>
            {`Label ${size}`}
          </Label>
        ))}
      </Wrapper>
    </ScrollView>
  )
}
