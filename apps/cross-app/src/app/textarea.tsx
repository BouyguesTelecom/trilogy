import { useState } from "react"
import { Textarea } from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function TextareaScreen() {
  const [value, setValue] = useState("")
  return (
    <ScrollView>
      <Wrapper title="Multiligne">
        <Textarea label="Message" rows={4} placeholder="Votre message" />
      </Wrapper>
      <Wrapper title="Compteur et aide">
        <Textarea
          label="Message"
          sample="150 caractères maximum"
          maxLength={150}
          value={value}
          onChange={setValue}
          help="Décrivez votre demande."
        />
      </Wrapper>
      <Wrapper title="États">
        <Textarea label="Obligatoire" required />
        <Textarea label="Succès" status="success" />
        <Textarea label="Avertissement" status="warning" />
        <Textarea label="Erreur" status="error" help="Saisissez un message." />
        <Textarea
          label="Lecture seule"
          readOnly
          defaultValue="Non modifiable"
        />
        <Textarea
          label="Désactivé"
          disabled
          placeholder="Indisponible"
          maxLength={150}
        />
      </Wrapper>
    </ScrollView>
  )
}