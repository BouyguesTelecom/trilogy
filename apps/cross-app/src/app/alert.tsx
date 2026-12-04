import { IconCamera } from "@/components"
import { Alert, AlertMarkup } from "@trilogy-ds/react"

import { Wrapper } from "../components/wrapper"

export default function AlertScreen() {
  return (
    <>
      <Wrapper title="Statuts">
        <Alert
          status="information"
          title="Information"
          description="Une mise à jour est disponible."
          icon={<IconCamera />}
        />
        <Alert
          status="success"
          title="Succès"
          description="Vos modifications sont enregistrées."
          icon={<IconCamera />}
        />
        <Alert
          status="warning"
          title="Attention"
          description="Vérifiez ces informations."
          icon={<IconCamera />}
        />
        <Alert
          status="error"
          title="Erreur"
          description="Une erreur est survenue."
          icon={<IconCamera />}
        />
      </Wrapper>
      <Wrapper title="Description seule">
        <Alert status="information" description="Un message complémentaire." />
      </Wrapper>
      <Wrapper title="Balises HTML du titre et de la description">
        {Object.values(AlertMarkup).map((markup) => (
          <Alert
            key={markup}
            title={`Titre ${markup}`}
            description={`Description ${markup}`}
            markupTitle={markup}
            markupDescription={markup}
          />
        ))}
      </Wrapper>
    </>
  )
}
