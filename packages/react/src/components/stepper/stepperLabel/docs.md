---
slug: stepper-label
name: StepperLabel
family: Navigation
familyOrder: 5
order: 11
parent: stepper
description: Writes the active step and the number of steps above the steps.
---

## Examples

### Basic

The text is built by the component from the active step and the number of steps, for example `Step 2 of 4`: the consumer never writes it.

```tsx
<Stepper value={2}>
  <StepperLabel />
  <Steps accessibilityLabel="Progress">
    <Step>Informations</Step>
    <Step>Paiement</Step>
    <Step>Confirmation</Step>
  </Steps>
</Stepper>
```

### Text

`getLabelText` builds the text from the active step, from 1, and the number of steps, for example to translate it.

```tsx
<Stepper value={2}>
  <StepperLabel getLabelText={(step, count) => `Étape ${step} sur ${count}`} />
  <Steps accessibilityLabel="Progression">
    <Step>Informations</Step>
    <Step>Paiement</Step>
    <Step>Confirmation</Step>
  </Steps>
</Stepper>
```

## API Reference

It renders nothing when the stepper has no steps. The step it writes stays between the first and the last one. Put it before `Steps`; it is optional.
