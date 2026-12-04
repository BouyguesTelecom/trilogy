import { useState } from "react"
import { Step, Stepper, StepperLabel, Steps, Text } from "@trilogy-ds/react"
import { Pressable } from "react-native"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const labels = ["Panier", "Livraison", "Paiement", "Confirmation"]

export default function StepperScreen() {
  const [value, setValue] = useState(1)
  return (
    <ScrollView>
      <Wrapper title="Stepper">
        <Stepper value={value}>
          <StepperLabel />
          <Steps accessibilityLabel="Checkout progress">
            {labels.map((label) => (
              <Step key={label}>{label}</Step>
            ))}
          </Steps>
        </Stepper>
        <Pressable
          accessibilityRole="button"
          onPress={() => setValue((current) => (current % labels.length) + 1)}
        >
          <Text>Next step</Text>
        </Pressable>
      </Wrapper>

      <Wrapper title="Stepper status">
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
      </Wrapper>

      <Wrapper title="Step statuses without StepperLabel">
        <Stepper value={4}>
          <Steps accessibilityLabel="Statuses">
            <Step status="information" />
            <Step status="success" />
            <Step status="warning" />
            <Step status="error" />
          </Steps>
        </Stepper>
      </Wrapper>

      <Wrapper title="Stepper translated (stepLabel, getLabelText)">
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
      </Wrapper>
    </ScrollView>
  )
}
