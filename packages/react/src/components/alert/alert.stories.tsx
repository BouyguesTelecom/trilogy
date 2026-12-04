import type { ComponentProps } from "react"

import { AlertStatus } from "./alert.types"
import { Alert } from "./alert.web"

type AlertArgs = ComponentProps<typeof Alert>
type AlertStory = { args?: AlertArgs }

const meta: {
  title: string
  component: typeof Alert
  args: AlertArgs
  argTypes: Record<string, { control: string; options: AlertStatus[] }>
} = {
  title: "Components/Alert",
  component: Alert,
  args: {
    description: "This is an alert message.",
  },
  argTypes: {
    status: {
      control: "select",
      options: Object.values(AlertStatus),
    },
  },
}

export default meta

export const Information: AlertStory = {
  args: { status: AlertStatus.information },
}

export const Success: AlertStory = {
  args: {
    status: AlertStatus.success,
    title: "Saved",
    description: "Your changes were saved.",
    icon: <span aria-hidden="true">✓</span>,
  },
}

export const Warning: AlertStory = {
  args: {
    status: AlertStatus.warning,
    description: "Review this information.",
  },
}

export const SemanticMarkup: AlertStory = {
  args: {
    title: "Maintenance",
    description: "Service resumes shortly.",
    markupTitle: "h2",
    markupDescription: "p",
  },
}

export const Error: AlertStory = {
  args: { status: AlertStatus.error, description: "Something went wrong." },
}
