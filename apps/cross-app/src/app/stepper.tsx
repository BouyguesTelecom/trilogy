import { useCallback, useState } from "react"
import { Step, Stepper, Text } from "@trilogy-ds/react"
import { Pressable } from "react-native"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const labels = ["Panier", "Livraison", "Paiement", "Confirmation"]
const formatStep = (step: number, count: number) => `Étape ${step} sur ${count}`

export default function StepperScreen() {
  const [value, setValue] = useState(1)
  const handleNext = useCallback(() => {
    setValue((current) => (current % labels.length) + 1)
  }, [])

  return (
    <ScrollView>
      <Wrapper title="Stepper">
        <Stepper value={value} accessibilityLabel="Checkout progress">
          {labels.map((label) => (
            <Step key={label}>{label}</Step>
          ))}
        </Stepper>
        <Pressable accessibilityRole="button" onPress={handleNext}>
          <Text>Next step</Text>
        </Pressable>
      </Wrapper>

      <Wrapper title="Stepper status">
        <Stepper value={3} accessibilityLabel="Checkout progress">
          <Step status="success" />
          <Step status="warning" />
          <Step>Paiement</Step>
          <Step status="error" />
          <Step />
        </Stepper>
      </Wrapper>

      <Wrapper title="Step statuses">
        <Stepper value={4} accessibilityLabel="Statuses">
          <Step status="information" />
          <Step status="success" />
          <Step status="warning" />
          <Step status="error" />
        </Stepper>
      </Wrapper>

      <Wrapper title="Stepper translated (stepLabel, getLabelText)">
        <Stepper
          value={2}
          accessibilityLabel="Progression"
          stepLabel={formatStep}
          getLabelText={formatStep}
        >
          <Step>Panier</Step>
          <Step>Livraison</Step>
          <Step>Paiement</Step>
        </Stepper>
      </Wrapper>
    </ScrollView>
  )
}
