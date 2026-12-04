import { Step } from "./step/step.web"
import { Stepper } from "./stepper.web"
import { StepperLabel } from "./stepperLabel/stepperLabel.web"
import { Steps } from "./steps/steps.web"

const meta: { title: string; component: typeof Stepper } = {
  title: "Components/Stepper",
  component: Stepper,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper value={2}>
      <StepperLabel />
      <Steps accessibilityLabel="Checkout progress">
        <Step>Panier</Step>
        <Step>Livraison</Step>
        <Step>Paiement</Step>
        <Step>Confirmation</Step>
      </Steps>
    </Stepper>
  ),
}

export const Status: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper value={3}>
      <StepperLabel />
      <Steps accessibilityLabel="Checkout progress">
        <Step status="success" />
        <Step status="warning" />
        <Step>Paiement</Step>
        <Step status="error" />
        <Step />
      </Steps>
    </Stepper>
  ),
}

export const Translated: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper
      value={2}
      stepLabel={(step, count) => `Étape ${step} sur ${count}`}
    >
      <StepperLabel
        getLabelText={(step, count) => `Étape ${step} sur ${count}`}
      />
      <Steps accessibilityLabel="Progression">
        <Step>Panier</Step>
        <Step>Livraison</Step>
        <Step>Paiement</Step>
      </Steps>
    </Stepper>
  ),
}

export const WithoutLabel: { render: () => React.JSX.Element } = {
  render: () => (
    <Stepper value={4}>
      <Steps accessibilityLabel="Statuses">
        <Step status="information" />
        <Step status="success" />
        <Step status="warning" />
        <Step status="error" />
      </Steps>
    </Stepper>
  ),
}
