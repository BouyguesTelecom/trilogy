import { Alert } from "@trilogy-ds/react"

import { Wrapper } from "../components/wrapper"

export default function AlertScreen() {
  return (
    <>
      <Wrapper title="Statuts">
        <Alert
          status="information"
          title="Information"
          description="Une mise à jour est disponible."
        />
        <Alert
          status="success"
          title="Succès"
          description="Vos modifications sont enregistrées."
        />
        <Alert
          status="warning"
          title="Attention"
          description="Vérifiez ces informations."
        />
        <Alert
          status="error"
          title="Erreur"
          description="Une erreur est survenue."
        />
      </Wrapper>
      <Wrapper title="Description seule">
        <Alert status="information" description="Un message complémentaire." />
      </Wrapper>
    </>
  )
}
