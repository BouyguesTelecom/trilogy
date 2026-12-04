import { TimelineItemContent } from "./content/timelineItemContent.web"
import { TimelineItem } from "./item/timelineItem.web"
import { TimelineItemMarker } from "./marker/timelineItemMarker.web"
import { Timeline } from "./timeline.web"

const meta: { title: string; component: typeof Timeline } = {
  title: "Components/Timeline",
  component: Timeline,
}
export default meta

const steps = [
  { state: "completed", label: "Commande confirmée" },
  { state: "completed", label: "Préparation" },
  { state: "current", label: "Expédition" },
  { state: "upcoming", label: "Livraison" },
] as const

const getStateText = (state: (typeof steps)[number]["state"]) =>
  ({ completed: "Terminé", current: "En cours", upcoming: "À venir" })[state]

const renderItems = ({ icon }: { icon?: React.ReactNode }) =>
  steps.map(({ state, label }) => (
    <TimelineItem key={label} state={state}>
      {icon && <TimelineItemMarker>{icon}</TimelineItemMarker>}
      <TimelineItemContent>
        <span>{label}</span>
      </TimelineItemContent>
    </TimelineItem>
  ))

export const Vertical: { render: () => React.JSX.Element } = {
  render: () => (
    <Timeline accessibilityLabel="Order tracking">{renderItems({})}</Timeline>
  ),
}

export const Horizontal: { render: () => React.JSX.Element } = {
  render: () => (
    <Timeline orientation="horizontal" accessibilityLabel="Order tracking">
      {renderItems({})}
    </Timeline>
  ),
}

export const Numbered: { render: () => React.JSX.Element } = {
  render: () => (
    <Timeline numbered accessibilityLabel="Order tracking">
      {renderItems({})}
    </Timeline>
  ),
}

export const Status: { render: () => React.JSX.Element } = {
  render: () => (
    <Timeline accessibilityLabel="Order tracking">
      <TimelineItem state="completed" status="success">
        <TimelineItemContent>
          <span>Paiement accepté</span>
        </TimelineItemContent>
      </TimelineItem>
      <TimelineItem state="current" status="warning">
        <TimelineItemContent>
          <span>Livraison retardée</span>
        </TimelineItemContent>
      </TimelineItem>
      <TimelineItem state="upcoming" status="error">
        <TimelineItemContent>
          <span>Livraison échouée</span>
        </TimelineItemContent>
      </TimelineItem>
    </Timeline>
  ),
}

export const Icons: { render: () => React.JSX.Element } = {
  render: () => (
    <Timeline accessibilityLabel="Order tracking">
      {renderItems({ icon: <span aria-hidden="true">★</span> })}
    </Timeline>
  ),
}

export const Translated: { render: () => React.JSX.Element } = {
  render: () => (
    <Timeline
      accessibilityLabel="Suivi de commande"
      getStateText={getStateText}
    >
      {renderItems({})}
    </Timeline>
  ),
}
