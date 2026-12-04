import {
  Text,
  Timeline,
  TimelineItem,
  TimelineItemContent,
  TimelineItemMarker,
  type TimelineItemState,
} from "@trilogy-ds/react"
import { StyleSheet } from "react-native"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const styles = StyleSheet.create({
  icon: { color: "#ffffff", fontSize: 12 },
})

const steps: { state: `${TimelineItemState}`; label: string }[] = [
  { state: "completed", label: "Commande confirmée" },
  { state: "completed", label: "Préparation" },
  { state: "current", label: "Expédition" },
  { state: "upcoming", label: "Livraison" },
  { state: "upcoming", label: "Retour possible" },
]

const getStateText = (state: `${TimelineItemState}`) =>
  ({ completed: "Terminé", current: "En cours", upcoming: "À venir" })[state]

export default function TimelineScreen() {
  return (
    <ScrollView>
      <Wrapper title="Timeline vertical">
        <Timeline
          accessibilityLabel="Suivi de commande"
          getStateText={getStateText}
        >
          {steps.map(({ state, label }) => (
            <TimelineItem key={label} state={state}>
              <TimelineItemContent>
                <Text>{label}</Text>
              </TimelineItemContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Wrapper>

      <Wrapper title="Timeline horizontal">
        <Timeline
          orientation="horizontal"
          accessibilityLabel="Suivi de commande"
          getStateText={getStateText}
        >
          {steps.slice(1, 4).map(({ state, label }) => (
            <TimelineItem key={label} state={state}>
              <TimelineItemContent>
                <Text>{label}</Text>
              </TimelineItemContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Wrapper>

      <Wrapper title="Timeline numbered">
        <Timeline
          numbered
          accessibilityLabel="Suivi de commande"
          getStateText={getStateText}
        >
          {steps.map(({ state, label }) => (
            <TimelineItem key={label} state={state}>
              <TimelineItemContent>
                <Text>{label}</Text>
              </TimelineItemContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Wrapper>

      <Wrapper title="Timeline status">
        <Timeline accessibilityLabel="Suivi de commande">
          <TimelineItem state="completed" status="success">
            <TimelineItemContent>
              <Text>Paiement accepté</Text>
            </TimelineItemContent>
          </TimelineItem>
          <TimelineItem state="current" status="warning">
            <TimelineItemContent>
              <Text>Livraison retardée</Text>
            </TimelineItemContent>
          </TimelineItem>
          <TimelineItem state="upcoming" status="error">
            <TimelineItemContent>
              <Text>Livraison échouée</Text>
            </TimelineItemContent>
          </TimelineItem>
        </Timeline>
      </Wrapper>

      <Wrapper title="Timeline icons">
        <Timeline
          accessibilityLabel="Suivi de commande"
          getStateText={getStateText}
        >
          {steps.slice(1, 4).map(({ state, label }) => (
            <TimelineItem key={label} state={state}>
              <TimelineItemMarker>
                <Text style={styles.icon}>★</Text>
              </TimelineItemMarker>
              <TimelineItemContent>
                <Text>{label}</Text>
              </TimelineItemContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Wrapper>
    </ScrollView>
  )
}
