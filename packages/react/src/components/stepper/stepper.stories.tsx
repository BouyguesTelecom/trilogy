import { Step } from "./step/step.web"
import { Stepper } from "./stepper.web"

const formatStep = (step: number, count: number) => `Étape ${step} sur ${count}`

const meta: { title: string; component: typeof Stepper } = {
  title: "Components/Stepper",
  component: Stepper,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper value={2} accessibilityLabel="Checkout progress">
      <Step>Panier</Step>
      <Step>Livraison</Step>
      <Step>Paiement</Step>
      <Step>Confirmation</Step>
    </Stepper>
  ),
}

export const Status: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper value={3} accessibilityLabel="Checkout progress">
      <Step status="success" />
      <Step status="warning" />
      <Step>Paiement</Step>
      <Step status="error" />
      <Step />
    </Stepper>
  ),
}

export const Translated: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper
      value={2}
      stepLabel={formatStep}
      getLabelText={formatStep}
      accessibilityLabel="Progression"
    >
      <Step>Panier</Step>
      <Step>Livraison</Step>
      <Step>Paiement</Step>
    </Stepper>
  ),
}

export const Statuses: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper value={4} accessibilityLabel="Statuses">
      <Step status="information" />
      <Step status="success" />
      <Step status="warning" />
      <Step status="error" />
    </Stepper>
  ),
}
